import { isPlaceholder, services, site } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/**
 * LocalBusiness subtype (`ProfessionalService`) + homepage BreadcrumbList JSON-LD.
 *
 * Strictly omits unconfirmed `[CLIENT TO PROVIDE]` contact/address fields so
 * search engines never ingest placeholder strings. Once real details are
 * entered in `lib/site.ts`, telephone, email, and PostalAddress populate
 * automatically.
 */
export function LocalBusinessJsonLd() {
  const baseUrl = (process.env.SITE_URL?.trim() || site.fallbackUrl).replace(/\/+$/, "");
  const b = site.business;

  const businessData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: baseUrl,
    image: `${baseUrl}/opengraph-image`,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Indian Wedding Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.summary,
          url: `${baseUrl}${s.href}`,
        },
      })),
    },
  };

  if (!isPlaceholder(b.legalName)) {
    businessData.legalName = b.legalName;
  }
  if (!isPlaceholder(b.phoneE164)) {
    businessData.telephone = b.phoneE164;
  }
  if (!isPlaceholder(b.email)) {
    businessData.email = b.email;
  }
  if (!isPlaceholder(b.mapsUrl)) {
    businessData.hasMap = b.mapsUrl;
  }

  const hasAddress = [b.address.street, b.address.city, b.address.state, b.address.postalCode].some(
    (part) => !isPlaceholder(part),
  );
  if (hasAddress) {
    businessData.address = {
      "@type": "PostalAddress",
      ...(!isPlaceholder(b.address.street) ? { streetAddress: b.address.street } : {}),
      ...(!isPlaceholder(b.address.city) ? { addressLocality: b.address.city } : {}),
      ...(!isPlaceholder(b.address.state) ? { addressRegion: b.address.state } : {}),
      ...(!isPlaceholder(b.address.postalCode) ? { postalCode: b.address.postalCode } : {}),
      addressCountry: b.address.country,
    };
  }

  const homeBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={businessData} />
      <JsonLd data={homeBreadcrumb} />
    </>
  );
}
