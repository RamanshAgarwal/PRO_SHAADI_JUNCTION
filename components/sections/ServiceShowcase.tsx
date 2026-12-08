import Link from "next/link";
import { services, type ServiceSlug } from "@/lib/site";
import { serviceDetails } from "@/lib/content";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { ButtonArrow } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { ParallaxLayer, Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Chapter-based editorial wedding journey across the three core services:
 * • Chapter I  — The Beginning (Matrimonial Matchmaking)
 * • Chapter II — The Vision (Wedding Planning & Management)
 * • Chapter III — The Celebration (Wedding Vendor Discovery)
 */

const chapters: Record<ServiceSlug, { numeral: string; title: string }> = {
  "matrimonial-matchmaking": { numeral: "Chapter I", title: "The Beginning" },
  "wedding-planning": { numeral: "Chapter II", title: "The Vision" },
  "vendor-discovery": { numeral: "Chapter III", title: "The Celebration" },
};

export function ServiceShowcase({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ol className="space-y-24 lg:space-y-32">
      {services.map((service, i) => {
        const d = serviceDetails[service.slug];
        const ch = chapters[service.slug];
        const Emblem = serviceEmblems[service.slug];
        const reversed = i % 2 === 1;
        return (
          <li key={service.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div
              className={`relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none ${reversed ? "lg:order-2 lg:col-start-8" : ""}`}
            >
              <ParallaxLayer speed={reversed ? -0.05 : 0.05} maxOffset={22}>
                <Reveal variant="mask-image">
                  <PhotoFrame
                    src={d.imageSrc}
                    alt={d.imageAlt}
                    label={d.imageLabel}
                    motif={d.motif}
                    tone={d.tone}
                    shape={i === 1 ? "rounded" : "arch"}
                    objectPosition={i === 0 ? "object-top" : "object-center"}
                    className="aspect-[4/5] w-full shadow-lift"
                    sizes="(min-width: 1024px) 38vw, (min-width: 640px) 420px, 88vw"
                  />
                </Reveal>
              </ParallaxLayer>
              <span
                aria-hidden
                className={`absolute -bottom-5 inline-flex size-20 items-center justify-center rounded-full border border-gold/55 bg-ivory text-burgundy shadow-soft transition-transform duration-(--duration-base) ease-elegant hover:scale-105 hover:border-burgundy ${reversed ? "-left-3 lg:-left-6" : "-right-3 lg:-right-6"}`}
              >
                <Emblem size={34} />
              </span>
            </div>

            <Reveal
              variant={reversed ? "slide-left" : "slide-right"}
              delay={120}
              className={`lg:col-span-6 ${reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-4xl leading-none text-gold italic sm:text-5xl">
                  {ch.numeral}
                </span>
                <span className="h-px flex-1 bg-champagne-deep/75" aria-hidden />
                <span className="eyebrow">{ch.title}</span>
              </div>
              <Heading className="mt-6 text-h2">{service.name}</Heading>
              <p className="mt-3 font-serif text-h4 text-burgundy italic">{d.headline}</p>
              <p className="mt-5 max-w-prose text-ink-muted">{d.description}</p>
              <ul className="mt-6 space-y-3">
                {d.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.9375rem] text-ink">
                    <CheckIcon size={18} className="mt-1 shrink-0 text-gold-deep" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={service.href}
                className="group/btn mt-8 inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[0.03em] text-burgundy underline decoration-gold/60 underline-offset-[6px] transition-colors hover:decoration-burgundy"
              >
                Explore {service.name}
                <ButtonArrow />
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
