import type { Metadata } from "next";
import { site } from "./site";

/**
 * Page & search-phrase plan — one primary phrase per page.
 * The phrase appears in the title, the H1 and the first paragraph of each page,
 * and is reflected in the URL. Titles ≤ 60 chars, descriptions ≤ 155 chars.
 * Phase 6 extends `pageMetadata()` with canonical, Open Graph and Twitter data.
 */

export type PageKey =
  | "home"
  | "about"
  | "services"
  | "matchmaking"
  | "planning"
  | "vendors"
  | "portfolio"
  | "contact"
  | "privacy";

export interface PageSeo {
  path: string;
  /** Primary search phrase. */
  phrase: string;
  title: string;
  description: string;
  /** Breadcrumb label. */
  label: string;
}

export const pages: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    phrase: "Indian wedding platform",
    title: "Indian Wedding Platform | Shaadi Junction",
    description:
      "Shaadi Junction is an Indian wedding platform for matrimonial matchmaking, wedding planning and vendor discovery. Begin your wedding journey with us.",
    label: "Home",
  },
  about: {
    path: "/about",
    phrase: "about Shaadi Junction",
    title: "About Shaadi Junction | Indian Wedding Platform",
    description:
      "Learn about Shaadi Junction — our story, philosophy, mission and values in helping Indian families with matchmaking, wedding planning and vendors.",
    label: "About",
  },
  services: {
    path: "/services",
    phrase: "wedding services in India",
    title: "Wedding Services in India | Shaadi Junction",
    description:
      "Explore Shaadi Junction's wedding services in India: matrimonial matchmaking, wedding planning and management, and wedding vendor discovery.",
    label: "Services",
  },
  matchmaking: {
    path: "/matrimonial-matchmaking",
    phrase: "matrimonial matchmaking service",
    title: "Matrimonial Matchmaking Service | Shaadi Junction",
    description:
      "A personal, family-centred matrimonial matchmaking service for Indian singles and families. Share your preferences and enquire with Shaadi Junction.",
    label: "Matrimonial Matchmaking",
  },
  planning: {
    path: "/wedding-planning",
    phrase: "wedding planning and management",
    title: "Wedding Planning and Management | Shaadi Junction",
    description:
      "Wedding planning and management for Indian weddings — from concept and budgets to vendors and on-the-day coordination. Enquire with Shaadi Junction.",
    label: "Wedding Planning",
  },
  vendors: {
    path: "/vendor-discovery",
    phrase: "wedding vendor discovery",
    title: "Wedding Vendor Discovery in India | Shaadi Junction",
    description:
      "Wedding vendor discovery for photographers, venues, decorators, caterers, makeup and mehendi artists and entertainment. Tell us what you need.",
    label: "Vendor Discovery",
  },
  portfolio: {
    path: "/portfolio",
    phrase: "Indian wedding portfolio",
    title: "Indian Wedding Portfolio & Gallery | Shaadi Junction",
    description:
      "Browse the Shaadi Junction Indian wedding portfolio — rituals, décor, venues, portraits and celebrations that inspire the weddings we help plan.",
    label: "Portfolio",
  },
  contact: {
    path: "/contact",
    phrase: "contact Shaadi Junction",
    title: "Contact Shaadi Junction | Wedding Enquiries",
    description:
      "Contact Shaadi Junction about matchmaking, wedding planning or vendor discovery. Send an enquiry, message us on WhatsApp or call our team.",
    label: "Contact",
  },
  privacy: {
    path: "/privacy-policy",
    phrase: "privacy policy",
    title: "Privacy Policy | Shaadi Junction",
    description:
      "How Shaadi Junction collects, uses, stores and deletes personal information submitted through our enquiry forms, and how to make a privacy request.",
    label: "Privacy Policy",
  },
};

/** Full per-page metadata: title, description, canonical, Open Graph & Twitter. */
export function pageMetadata(key: PageKey): Metadata {
  const p = pages[key];
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: {
      canonical: p.path,
    },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      title: p.title,
      description: p.description,
      url: p.path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: ["/opengraph-image"],
    },
  };
}
