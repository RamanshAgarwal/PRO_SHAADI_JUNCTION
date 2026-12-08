import Link from "next/link";
import { services, type ServiceSlug } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/MotionPrimitives";

/** Cross-links to the other two services (internal linking between service pages). */
export function RelatedServices({ current }: { current: ServiceSlug }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <Section tone="ivory" spacing="compact" labelledBy="related-services">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">One platform, three services</p>
          <h2 id="related-services" className="mt-3 text-h3">
            Explore our other services
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-burgundy underline decoration-gold/60 underline-offset-4 hover:decoration-burgundy"
        >
          View all wedding services
        </Link>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {others.map((s, idx) => {
          const Emblem = serviceEmblems[s.slug];
          return (
            <li key={s.slug}>
              <Reveal delay={idx * 100} className="h-full">
                <Link
                href={s.href}
                className="card-lift group flex h-full items-start gap-5 rounded-card border border-champagne-deep/60 bg-pearl/60 p-6 hover:border-burgundy/40 hover:bg-ivory hover:shadow-lift sm:p-7"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-burgundy text-gold-light">
                  <Emblem size={26} />
                </span>
                <span className="flex-1">
                  <span className="block font-serif text-h4 text-ink">{s.name}</span>
                  <span className="mt-1.5 block text-[0.9375rem] text-ink-muted">{s.summary}</span>
                </span>
                <ArrowUpRightIcon
                  size={22}
                  className="mt-1 shrink-0 text-gold-deep transition-transform duration-(--duration-base) ease-elegant group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                />
              </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
