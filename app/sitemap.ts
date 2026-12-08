import type { MetadataRoute } from "next";
import { pages, type PageKey } from "@/lib/pages";
import { site } from "@/lib/site";

const priorities: Record<PageKey, number> = {
  home: 1.0,
  services: 0.9,
  matchmaking: 0.9,
  planning: 0.9,
  vendors: 0.9,
  about: 0.8,
  portfolio: 0.8,
  contact: 0.8,
  privacy: 0.3,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.SITE_URL?.trim() || site.fallbackUrl).replace(/\/+$/, "");
  const lastModified = new Date();

  return (Object.keys(pages) as PageKey[]).map((key) => {
    const p = pages[key];
    return {
      url: `${baseUrl}${p.path === "/" ? "" : p.path}`,
      lastModified,
      changeFrequency: key === "privacy" ? "yearly" : "monthly",
      priority: priorities[key],
    };
  });
}
