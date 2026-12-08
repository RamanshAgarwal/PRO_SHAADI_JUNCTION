import "server-only";
import { MongoClient, type Collection, type Db } from "mongodb";
import type { ServiceSlug } from "./site";

/**
 * MongoDB Atlas connection using the official MongoDB Node.js driver.
 * Cached across serverless / dev hot-reload invocations on globalThis.
 *
 * Indexes are created exclusively via `npm run setup-db` (scripts/setup-db.mjs),
 * never on enquiry requests.
 */

export type AlertStatus = "pending" | "sent" | "failed";

export interface LeadDocument {
  name: string;
  phone: string;
  service: ServiceSlug;
  message: string;
  pageUrl: string;
  consentAt: Date;
  createdAt: Date;
  alertStatus: AlertStatus;
}

export interface RateLimitDocument {
  ipHash: string;
  createdAt: Date;
  expiresAt: Date;
}

declare global {
  var __shaadiMongoClientPromise: Promise<MongoClient> | undefined;
}

function getRequiredEnv(name: "MONGODB_URI" | "MONGODB_DB"): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required server environment variable: ${name}`);
  }
  return value;
}

async function getClient(): Promise<MongoClient> {
  if (!globalThis.__shaadiMongoClientPromise) {
    const uri = getRequiredEnv("MONGODB_URI");
    const isLocalPlain =
      process.env.NODE_ENV !== "production" &&
      (uri.startsWith("mongodb://127.0.0.1") || uri.startsWith("mongodb://localhost"));

    const client = new MongoClient(uri, {
      tls: isLocalPlain ? undefined : true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
    });

    globalThis.__shaadiMongoClientPromise = client.connect().catch((err) => {
      globalThis.__shaadiMongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis.__shaadiMongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(getRequiredEnv("MONGODB_DB"));
}

export async function getLeadsCollection(): Promise<Collection<LeadDocument>> {
  const db = await getDb();
  return db.collection<LeadDocument>("leads");
}

export async function getRateLimitsCollection(): Promise<Collection<RateLimitDocument>> {
  const db = await getDb();
  return db.collection<RateLimitDocument>("rate_limits");
}
