#!/usr/bin/env node
/**
 * One-time / repeatable MongoDB Atlas index setup for Shaadi Junction.
 * Run with: npm run setup-db
 *
 * Indexes created:
 *   1. leads.createdAt        — TTL index (365 days = 31,536,000 seconds)
 *   2. rate_limits.expiresAt  — TTL index (expireAfterSeconds: 0)
 *   3. rate_limits.ipHash+createdAt — compound index for fast 10-minute counts
 */

import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient } from "mongodb";

// Load .env.local or .env from the project root (Node 20.12+ / 24 built-in, no dotenv package needed)
const projectRoot = fileURLToPath(new URL("..", import.meta.url));
for (const filename of [".env.local", ".env"]) {
  const full = resolve(projectRoot, filename);
  if (existsSync(full) && typeof process.loadEnvFile === "function") {
    try {
      process.loadEnvFile(full);
    } catch (err) {
      console.warn(
        `Warning: could not parse ${filename}:`,
        err instanceof Error ? err.message : "unknown error",
      );
    }
  }
}

const uri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB?.trim();

if (!uri || !dbName) {
  console.error("Error: MONGODB_URI and MONGODB_DB must be set before running setup-db.");
  process.exit(1);
}

const LEAD_TTL_SECONDS = 365 * 24 * 60 * 60; // 31,536,000 seconds (365 days)

const isLocalPlain =
  uri.startsWith("mongodb://127.0.0.1") || uri.startsWith("mongodb://localhost");

const client = new MongoClient(uri, {
  tls: isLocalPlain ? undefined : true,
  serverSelectionTimeoutMS: 8000,
});

try {
  await client.connect();
  const db = client.db(dbName);

  const leads = db.collection("leads");
  await leads.createIndex(
    { createdAt: 1 },
    { name: "leads_createdAt_ttl_365d", expireAfterSeconds: LEAD_TTL_SECONDS },
  );

  const rateLimits = db.collection("rate_limits");
  await rateLimits.createIndex(
    { expiresAt: 1 },
    { name: "rate_limits_expiresAt_ttl", expireAfterSeconds: 0 },
  );
  await rateLimits.createIndex(
    { ipHash: 1, createdAt: -1 },
    { name: "rate_limits_ipHash_createdAt" },
  );

  console.log(`Indexes verified on database "${dbName}":`);
  console.log("  - leads: leads_createdAt_ttl_365d (365 days)");
  console.log("  - rate_limits: rate_limits_expiresAt_ttl (0s after expiresAt)");
  console.log("  - rate_limits: rate_limits_ipHash_createdAt");
} catch (err) {
  console.error("Failed to create database indexes:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await client.close();
}
