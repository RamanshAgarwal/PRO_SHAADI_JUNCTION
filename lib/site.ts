/**
 * Shaadi Junction — single source of truth for business details and services.
 *
 * Every value marked `[CLIENT TO PROVIDE]` is an unconfirmed placeholder.
 * Do NOT replace placeholders with invented data. Production deployment must
 * use client-approved information only (see README → "Client inputs required").
 *
 * This module is safe to import from both Server and Client Components: it
 * contains no secrets. Secrets live in server-only environment variables.
 */

export const PLACEHOLDER = "[CLIENT TO PROVIDE]" as const;

/** True when a config value is still an unconfirmed placeholder. */
export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || value.includes(PLACEHOLDER);
}

export type ServiceSlug = "matrimonial-matchmaking" | "wedding-planning" | "vendor-discovery";

export interface Service {
  /** Stable machine value — also the only accepted value in enquiry validation. */
  slug: ServiceSlug;
  /** Short label for navigation and form options. */
  label: string;
  /** Full service name. */
  name: string;
  /** Route path of the dedicated service page. */
  href: `/${ServiceSlug}`;
  /** One-line summary used in cards, menus and meta copy. */
  summary: string;
}

export const services: readonly Service[] = [
  {
    slug: "matrimonial-matchmaking",
    label: "Matchmaking",
    name: "Matrimonial Matchmaking",
    href: "/matrimonial-matchmaking",
    summary:
      "Personal, family-centred matchmaking guidance to help you meet a compatible life partner.",
  },
  {
    slug: "wedding-planning",
    label: "Wedding Planning",
    name: "Wedding Planning & Management",
    href: "/wedding-planning",
    summary:
      "Thoughtful planning and on-the-day management, so your family can be present for every ritual.",
  },
  {
    slug: "vendor-discovery",
    label: "Vendor Discovery",
    name: "Wedding Vendor Discovery",
    href: "/vendor-discovery",
    summary:
      "Guidance in finding photographers, venues, decorators, caterers and more for your celebration.",
  },
] as const;

/** Tuple of allowed service values for Zod `z.enum(...)`. */
export const serviceSlugs = services.map((s) => s.slug) as [ServiceSlug, ...ServiceSlug[]];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export const site = {
  name: "Shaadi Junction",
  /** Pending client approval — see brand/brand-guide.md for alternatives. */
  tagline: "Where Every Love Story Finds Its Beginning.",
  taglineApproved: false,
  description:
    "Shaadi Junction brings matrimonial matchmaking, wedding planning and wedding vendor discovery together for families across India.",
  locale: "en_IN",
  language: "en-IN",

  /**
   * Public canonical origin. Read from the SITE_URL env var at build/runtime on
   * the server; this fallback is only used for local development.
   */
  fallbackUrl: "http://localhost:3000",

  business: {
    legalName: PLACEHOLDER,
    founderName: PLACEHOLDER,
    /** Display format, e.g. "+91 98XXX XXXXX". */
    phoneDisplay: PLACEHOLDER,
    /** E.164 format without spaces, e.g. "+9198XXXXXXXX". Used for tel: links. */
    phoneE164: PLACEHOLDER,
    /** Digits only with country code, e.g. "9198XXXXXXXX". Used for wa.me links. */
    whatsappNumber: PLACEHOLDER,
    email: PLACEHOLDER,
    address: {
      street: PLACEHOLDER,
      locality: PLACEHOLDER,
      city: PLACEHOLDER,
      state: PLACEHOLDER,
      postalCode: PLACEHOLDER,
      country: "IN",
    },
    /** Exact client-provided Google Maps pin URL. Never embedded — link only. */
    mapsUrl: PLACEHOLDER,
    hours: PLACEHOLDER,
    /** Client-approved service-area description (no invented branches/offices). */
    serviceArea: PLACEHOLDER,
    /** Domain, e.g. "shaadijunction.in". */
    domain: PLACEHOLDER,
  },

  /** Default pre-filled WhatsApp message (plain text, URL-encoded at use). */
  whatsappGreeting: "Hello Shaadi Junction, I would like to know more about your services.",

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],

  legal: {
    privacyPolicyHref: "/privacy-policy",
    /** Lead retention period in days — mirrored by the MongoDB TTL index. */
    leadRetentionDays: 365,
    privacyPolicyReviewed: false,
  },
} as const;

export type Site = typeof site;
