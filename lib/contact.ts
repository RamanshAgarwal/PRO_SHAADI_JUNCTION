import { isPlaceholder, site } from "@/lib/site";

/**
 * Builds outbound contact URLs from lib/site.ts.
 * Each helper returns `null` while the underlying client detail is still a
 * `[CLIENT TO PROVIDE]` placeholder, so the UI never renders a broken or
 * invented tel:/wa.me/maps link.
 */

export type ContactChannel = "whatsapp" | "call" | "map" | "email";

export function whatsappHref(message: string = site.whatsappGreeting): string | null {
  const number = site.business.whatsappNumber;
  if (isPlaceholder(number)) return null;
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function telHref(): string | null {
  const phone = site.business.phoneE164;
  if (isPlaceholder(phone)) return null;
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function mapsHref(): string | null {
  const url = site.business.mapsUrl;
  if (isPlaceholder(url)) return null;
  return url;
}

export function mailHref(): string | null {
  const email = site.business.email;
  if (isPlaceholder(email)) return null;
  return `mailto:${email}`;
}

export function contactHref(channel: ContactChannel): string | null {
  switch (channel) {
    case "whatsapp":
      return whatsappHref();
    case "call":
      return telHref();
    case "map":
      return mapsHref();
    case "email":
      return mailHref();
  }
}

/** Single-line postal address, or the placeholder while unconfirmed. */
export function formatAddress(): string {
  const a = site.business.address;
  const parts = [a.street, a.locality, a.city, a.state, a.postalCode];
  if (parts.every(isPlaceholder)) return a.street;
  return parts.filter((p) => !isPlaceholder(p)).join(", ");
}

/** Whether a channel opens an external site (new tab + noopener noreferrer). */
export function isExternalChannel(channel: ContactChannel): boolean {
  return channel === "whatsapp" || channel === "map";
}
