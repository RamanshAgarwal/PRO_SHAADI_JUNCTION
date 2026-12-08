import "server-only";
import { getService, type ServiceSlug } from "./site";
import type { AlertStatus } from "./db";

/**
 * WhatsApp Cloud API lead alert integration.
 *
 * Called ONCE after a valid enquiry is persisted in MongoDB.
 * • Uses Bearer token authentication and server-only environment variables.
 * • Sends an approved Utility template message (language: `en`) with 4 body params:
 *   1. Customer name
 *   2. Customer phone (+91XXXXXXXXXX)
 *   3. Selected service name
 *   4. Page URL
 * • Strict 5-second timeout (`AbortSignal.timeout(5000)`).
 * • Never throws to the caller: returns `"sent"` or `"failed"` so the saved
 *   lead is always retained and the visitor's success response is unaffected.
 */

const WHATSAPP_TIMEOUT_MS = 5000;

export interface WhatsAppAlertPayload {
  name: string;
  phone: string;
  service: ServiceSlug;
  pageUrl: string;
}

function getWhatsAppConfig() {
  const base = process.env.WHATSAPP_API_BASE?.trim().replace(/\/+$/, "");
  const version = process.env.WHATSAPP_API_VERSION?.trim().replace(/^\/+|\/+$/g, "");
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const token = process.env.WHATSAPP_TOKEN?.trim();
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const to = process.env.LEAD_ALERT_TO?.trim().replace(/\D/g, "");

  if (!base || !version || !phoneNumberId || !token || !templateName || !to) {
    return null;
  }

  return { base, version, phoneNumberId, token, templateName, to };
}

export async function sendWhatsAppLeadAlert(
  payload: WhatsAppAlertPayload,
): Promise<Extract<AlertStatus, "sent" | "failed">> {
  const cfg = getWhatsAppConfig();
  if (!cfg) {
    console.warn("[whatsapp] Skipping alert: Meta WhatsApp Cloud API credentials not configured.");
    return "failed";
  }

  const serviceName = getService(payload.service).name;
  const endpoint = `${cfg.base}/${cfg.version}/${cfg.phoneNumberId}/messages`;

  const body = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: cfg.to,
    type: "template",
    template: {
      name: cfg.templateName,
      language: { code: "en" },
      components: [
        {
          type: "body",
          parameters: [
            { type: "text", text: payload.name },
            { type: "text", text: payload.phone },
            { type: "text", text: serviceName },
            { type: "text", text: payload.pageUrl },
          ],
        },
      ],
    },
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(WHATSAPP_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`[whatsapp] Cloud API returned HTTP ${response.status}`);
      return "failed";
    }

    return "sent";
  } catch (err) {
    console.error("[whatsapp] Alert failed:", err instanceof Error ? err.message : "unknown");
    return "failed";
  }
}
