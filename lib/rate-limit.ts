import "server-only";
import { createHash } from "node:crypto";
import { getRateLimitsCollection } from "./db";

/**
 * IP-based rate limiting backed by MongoDB TTL documents.
 *
 * • Maximum 5 enquiry submissions per IP per 10 minutes.
 * • 6th submission is rejected with HTTP 429.
 * • Stores ONLY a salted SHA-256 hash of the IP — never the raw IP.
 * • Rate-limit records are kept in a separate `rate_limits` collection and are
 *   never linked to or stored inside `leads` documents.
 */

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT?.trim();
  if (!salt) {
    throw new Error("Missing required server environment variable: IP_HASH_SALT");
  }
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export async function checkAndRecordRateLimit(ip: string): Promise<RateLimitResult> {
  const ipHash = hashIp(ip);
  const now = new Date();
  const windowStart = new Date(now.getTime() - RATE_LIMIT_WINDOW_MS);
  const expiresAt = new Date(now.getTime() + RATE_LIMIT_WINDOW_MS);

  const collection = await getRateLimitsCollection();

  const recentCount = await collection.countDocuments({
    ipHash,
    createdAt: { $gte: windowStart },
  });

  if (recentCount >= RATE_LIMIT_MAX) {
    const oldest = await collection.findOne(
      { ipHash, createdAt: { $gte: windowStart } },
      { sort: { createdAt: 1 }, projection: { createdAt: 1 } },
    );
    const retryMs = oldest
      ? Math.max(1000, oldest.createdAt.getTime() + RATE_LIMIT_WINDOW_MS - now.getTime())
      : RATE_LIMIT_WINDOW_MS;

    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(retryMs / 1000),
    };
  }

  await collection.insertOne({
    ipHash,
    createdAt: now,
    expiresAt,
  });

  return { allowed: true, retryAfterSeconds: 0 };
}
