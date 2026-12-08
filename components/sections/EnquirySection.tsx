import type { ReactNode } from "react";
import type { ServiceSlug } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactQuickLinks } from "./ContactQuickLinks";
import { Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Enquiry block used on Home and every service page (short form) and on the
 * Contact page (advanced form). Split layout: reassurance copy + direct
 * contact on the left, form card on the right.
 */
export function EnquirySection({
  id = "enquiry",
  eyebrow = "Begin your journey",
  title,
  intro,
  variant = "short",
  defaultService,
  tone = "pearl",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro: ReactNode;
  variant?: "short" | "advanced";
  defaultService?: ServiceSlug;
  tone?: "pearl" | "ivory" | "rose";
}) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} tone={tone} labelledBy={headingId}>
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="mt-4 text-h2">
            {title}
          </h2>
          <div className="mt-5 text-lead text-ink-muted">{intro}</div>

          <dl className="mt-10 space-y-5 border-t border-champagne-deep/60 pt-8">
            {[
              ["Share a few details", "Your name, mobile number and the service you need."],
              ["We get in touch", "Our team contacts you on the number you share to understand your requirements."],
              ["Plan the next step", "Together we agree on how Shaadi Junction can help."],
            ].map(([term, desc], i) => (
              <div key={term} className="flex gap-4">
                <dt className="font-serif text-2xl leading-none text-gold italic" aria-hidden>
                  {i + 1}
                </dt>
                <dd>
                  <span className="block font-semibold text-ink">{term}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-ink-muted">{desc}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <p className="text-sm font-semibold text-ink">Prefer to talk directly?</p>
            <ContactQuickLinks className="mt-3" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-card border border-champagne-deep/50 bg-ivory p-6 shadow-lift sm:p-9">
            <span aria-hidden className="absolute inset-x-8 -top-px h-px bg-linear-to-r from-transparent via-gold to-transparent" />
            <EnquiryForm variant={variant} defaultService={defaultService} idPrefix={id} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
