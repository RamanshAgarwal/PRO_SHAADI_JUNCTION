import { NextResponse, type NextRequest } from "next/server";
import {
  enquirySchema,
  hasUnsafePayload,
  MIN_ELAPSED_MS,
  saveLead,
  updateLeadAlertStatus,
} from "@/lib/leads";
import { checkAndRecordRateLimit, extractClientIp } from "@/lib/rate-limit";
import { sendWhatsAppLeadAlert } from "@/lib/whatsapp";

/**
 * POST /api/enquiry
 *
 * Security controls:
 * • POST only, JSON only (`application/json`).
 * • Max request body size: 10KB.
 * • Strict Origin validation (rejects missing or mismatched Origin with 403).
 * • Rejects NoSQL operators (`$`, `.`) and unexpected objects/fields (400).
 * • Hidden honeypot returns generic 200 without saving.
 * • Timing check rejects submissions faster than 3000ms (400).
 * • Rate limit: 5 per IP per 10 minutes using salted SHA-256 hash; 6th returns 429.
 * • Never exposes internal errors or stack traces.
 */

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10 * 1024; // 10KB

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: HeadersInit,
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getAllowedOrigins(request: NextRequest): Set<string> {
  const allowed = new Set<string>();

  const configured = process.env.SITE_URL?.trim();
  if (configured) {
    try {
      allowed.add(new URL(configured).origin);
    } catch {
      // Ignore malformed SITE_URL
    }
  }

  // Allow the deployment's own request origin (covers localhost & Vercel preview URLs)
  const host = request.headers.get("host");
  if (host) {
    const proto =
      request.headers.get("x-forwarded-proto") ??
      (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
    allowed.add(`${proto}://${host}`);
  }

  return allowed;
}

function isOriginAllowed(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  return getAllowedOrigins(request).has(origin);
}

export async function POST(request: NextRequest) {
  // 1. Origin check (CSRF / cross-origin protection)
  if (!isOriginAllowed(request)) {
    return jsonResponse({ ok: false, error: "Forbidden origin." }, 403);
  }

  // 2. JSON-only Content-Type check
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, error: "Content-Type must be application/json." }, 415);
  }

  // 3. Request size limit (10KB) — check header and actual UTF-8 byte length
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request payload is too large." }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: "Unable to read request body." }, 400);
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request payload is too large." }, 413);
  }

  // 4. Parse JSON & reject NoSQL injection / nested object payloads
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (hasUnsafePayload(parsedJson)) {
    return jsonResponse({ ok: false, error: "Invalid request fields." }, 400);
  }

  // 5. Honeypot check (return generic success without saving if filled)
  const rawWebsite = (parsedJson as Record<string, unknown>).website;
  if (typeof rawWebsite === "string" && rawWebsite.trim().length > 0) {
    return jsonResponse(
      { ok: true, message: "Thank you. Your enquiry has been received." },
      200,
    );
  }

  // 6. Strict Zod validation (rejects unknown fields, invalid phone/service, unticked consent)
  const validated = enquirySchema.safeParse(parsedJson);
  if (!validated.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validated.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return jsonResponse(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      400,
    );
  }

  const data = validated.data;

  // 7. Minimum elapsed time check (rejects bot submissions faster than 3 seconds)
  if (data.elapsedMs < MIN_ELAPSED_MS) {
    return jsonResponse(
      { ok: false, error: "Please take a moment before submitting your enquiry." },
      400,
    );
  }

  // 8. Rate limiting (5 submissions per IP per 10 minutes; 6th returns 429)
  try {
    const ip = extractClientIp(request.headers);
    const limit = await checkAndRecordRateLimit(ip);
    if (!limit.allowed) {
      return jsonResponse(
        {
          ok: false,
          error: "Too many enquiries sent from this connection. Please try again in a few minutes.",
        },
        429,
        { "Retry-After": String(limit.retryAfterSeconds) },
      );
    }
  } catch (err) {
    console.error("[enquiry] rate-limit failure:", err instanceof Error ? err.message : "unknown");
    return jsonResponse(
      { ok: false, error: "We could not process your enquiry right now. Please try again shortly." },
      503,
    );
  }

  // 9. Persist lead in MongoDB
  let savedId;
  try {
    const saved = await saveLead({
      name: data.name,
      phone: data.phone,
      service: data.service,
      message: data.message,
      pageUrl: data.pageUrl,
    });
    savedId = saved.id;
  } catch (err) {
    console.error("[enquiry] database save failure:", err instanceof Error ? err.message : "unknown");
    return jsonResponse(
      { ok: false, error: "We could not save your enquiry right now. Please try again or reach us on WhatsApp." },
      503,
    );
  }

  // 10. Send exactly one WhatsApp Cloud API notification after persistence.
  // Visitor success depends ONLY on lead persistence; lead is never deleted if WhatsApp fails.
  const alertStatus = await sendWhatsAppLeadAlert({
    name: data.name,
    phone: data.phone,
    service: data.service,
    pageUrl: data.pageUrl,
  });

  try {
    await updateLeadAlertStatus(savedId, alertStatus);
  } catch (err) {
    console.error(
      "[enquiry] failed to update alertStatus:",
      err instanceof Error ? err.message : "unknown",
    );
  }

  return jsonResponse(
    {
      ok: true,
      message: "Thank you. Your enquiry has been received and our team will get in touch soon.",
    },
    201,
  );
}
