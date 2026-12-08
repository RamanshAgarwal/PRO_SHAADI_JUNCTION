import "server-only";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { serviceSlugs, type ServiceSlug } from "./site";
import { getLeadsCollection, type AlertStatus, type LeadDocument } from "./db";

/**
 * Enquiry validation (Zod) and lead persistence.
 *
 * Security & privacy guarantees:
 * • Rejects extra/unknown keys (`z.strictObject`).
 * • Rejects nested objects and MongoDB operator keys (`$`, `.`) before validation.
 * • Normalises valid Indian 10-digit mobile numbers to `+91XXXXXXXXXX`.
 * • Stores all submitted text as plain text only.
 * • Never stores IP address or User-Agent in lead records.
 */

export const MIN_ELAPSED_MS = 3000;

/** Strips ASCII control characters (except newlines/tabs in messages) to keep stored text plain. */
function cleanPlainText(value: string, allowNewlines = false): string {
  const pattern = allowNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, "").trim();
}

/**
 * Normalizes an Indian 10-digit mobile number to `+91XXXXXXXXXX`.
 * Accepts `9876543210`, `09876543210`, `919876543210`, `+91 98765 43210`, etc.
 * First digit of the 10-digit subscriber number must be 6–9.
 */
export function normalizeIndianPhone(input: string): string | null {
  const trimmed = input.trim();
  if (!/^[+\d\s\-()]+$/.test(trimmed)) return null;

  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return `+91${digits}`;
}

/**
 * Rejects non-plain objects, nested object/array values (e.g. `{ "$ne": "" }`),
 * or keys starting with `$` / containing `.` (NoSQL injection defence-in-depth).
 */
export function hasUnsafePayload(raw: unknown): boolean {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return true;
  }
  const record = raw as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (key.startsWith("$") || key.includes(".") || key === "__proto__" || key === "constructor" || key === "prototype") {
      return true;
    }
    const val = record[key];
    if (val !== null && val !== undefined && typeof val === "object") {
      return true;
    }
  }
  return false;
}

export const enquirySchema = z.strictObject({
  name: z
    .string({ error: "Please enter your name." })
    .transform((v) => cleanPlainText(v, false))
    .refine((v) => v.length >= 2 && v.length <= 80, {
      message: "Name must be between 2 and 80 characters.",
    }),

  phone: z
    .string({ error: "Please enter your mobile number." })
    .transform((v) => v.trim())
    .refine((v) => normalizeIndianPhone(v) !== null, {
      message: "Please enter a valid 10-digit Indian mobile number.",
    })
    .transform((v) => normalizeIndianPhone(v)!),

  service: z.enum(serviceSlugs, {
    error: "Please select a valid service.",
  }),

  message: z
    .string({ error: "Message must be plain text." })
    .optional()
    .default("")
    .transform((v) => cleanPlainText(v, true))
    .refine((v) => v.length <= 1000, {
      message: "Message must be 1000 characters or fewer.",
    }),

  consent: z.literal(true, {
    error: "Please agree to the Privacy Policy before submitting.",
  }),

  pageUrl: z
    .string()
    .optional()
    .default("/")
    .transform((v) => cleanPlainText(v, false))
    .refine((v) => v.length <= 200 && v.startsWith("/"), {
      message: "Invalid page reference.",
    }),

  elapsedMs: z
    .number({ error: "Invalid submission timing." })
    .finite()
    .nonnegative(),

  /** Hidden honeypot field — must stay empty for real visitors. */
  website: z
    .string()
    .max(200)
    .optional()
    .default(""),
});

export type ValidatedEnquiry = z.infer<typeof enquirySchema>;

export interface SavedLead {
  id: ObjectId;
  doc: LeadDocument;
}

export async function saveLead(input: {
  name: string;
  phone: string;
  service: ServiceSlug;
  message: string;
  pageUrl: string;
}): Promise<SavedLead> {
  const now = new Date();
  const doc: LeadDocument = {
    name: input.name,
    phone: input.phone,
    service: input.service,
    message: input.message,
    pageUrl: input.pageUrl,
    consentAt: now,
    createdAt: now,
    alertStatus: "pending",
  };

  const collection = await getLeadsCollection();
  const result = await collection.insertOne(doc);

  return { id: result.insertedId, doc };
}

export async function updateLeadAlertStatus(id: ObjectId, status: AlertStatus): Promise<void> {
  const collection = await getLeadsCollection();
  await collection.updateOne({ _id: id }, { $set: { alertStatus: status } });
}
