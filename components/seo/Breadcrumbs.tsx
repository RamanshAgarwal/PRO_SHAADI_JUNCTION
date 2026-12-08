import Link from "next/link";
import { site } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/**
 * Visual breadcrumb trail + matching BreadcrumbList JSON-LD so markup and
 * structured data stay in sync on every page.
 */
export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  const baseUrl = (process.env.SITE_URL?.trim() || site.fallbackUrl).replace(/\/+$/, "");
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${baseUrl}${item.href === "/" ? "" : item.href}`,
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-ink-subtle">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-medium text-ink-muted">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 transition-colors hover:text-burgundy hover:underline"
                  >
                    {item.label}
                  </Link>
                  <span aria-hidden className="text-gold">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    </>
  );
}
