import type { Metadata } from "next";
import Link from "next/link";
import { getService, site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqAccordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("services");

const guide = [
  {
    situation: "You or your family are looking for a life partner",
    slug: "matrimonial-matchmaking",
  },
  {
    situation: "The match is made and the wedding needs planning",
    slug: "wedding-planning",
  },
  {
    situation: "You need the right photographer, venue, decorator or caterer",
    slug: "vendor-discovery",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.services.label, href: pages.services.path },
        ]}
        eyebrow="Our services"
        title={
          <>
            Wedding services in India, <span className="text-burgundy italic">brought together</span>
          </>
        }
        intro={
          <p>
            {site.name} offers three wedding services in India on one platform — matrimonial
            matchmaking, wedding planning and management, and wedding vendor discovery. Begin with
            the one you need today, and we will be here for the chapters that follow.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/contact#enquiry" size="lg" arrow>
              Enquire Now
            </ButtonLink>
            <ButtonLink href="#service-list" size="lg" variant="secondary">
              View Services
            </ButtonLink>
          </>
        }
        image={{
          src: editorialMedia.mandap,
          motif: "mandap",
          tone: "dusk",
          alt: "An elegantly decorated Indian wedding mandap",
          label: "Wedding mandap",
        }}
        accent={{
          src: editorialMedia.decor,
          motif: "toran",
          tone: "champagne",
          alt: "Marigold floral décor detail",
          label: "Marigold décor",
        }}
      />

      <Section id="service-list" tone="pearl" labelledBy="service-list-heading">
        <SectionHeading
          id="service-list-heading"
          eyebrow="Three services"
          title="Choose your starting point"
          lead="Each service has its own dedicated page with more detail. Select a service to learn how it works."
          align="center"
        />
        <OrnamentDivider className="mt-8 mb-16 lg:mb-24" />
        <ServiceShowcase />
      </Section>

      {/* Which service is right for you */}
      <Section labelledBy="guide-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            id="guide-heading"
            eyebrow="Not sure where to begin?"
            title="Find the service that fits your moment"
            lead="Every wedding journey starts in a different place. Here is a simple guide."
            className="lg:col-span-5"
          />
          <ul className="divide-y divide-champagne-deep/60 border-y border-champagne-deep/60 lg:col-span-7">
            {guide.map((g) => {
              const s = getService(g.slug);
              const Emblem = serviceEmblems[g.slug];
              return (
                <li key={g.slug}>
                  <Link
                    href={s.href}
                    className="group flex items-center gap-5 py-6 transition-colors sm:gap-6 sm:py-7"
                  >
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-rose-soft text-burgundy transition-colors duration-(--duration-base) group-hover:bg-burgundy group-hover:text-gold-light">
                      <Emblem size={24} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.9375rem] text-ink-muted">{g.situation}</span>
                      <span className="mt-1 block font-serif text-h4 text-ink transition-colors group-hover:text-burgundy">
                        {s.name}
                      </span>
                    </span>
                    <ArrowRightIcon
                      size={22}
                      className="shrink-0 text-gold-deep transition-transform duration-(--duration-base) ease-elegant group-hover:translate-x-1 group-hover:text-burgundy"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section tone="rose" labelledBy="services-how-heading">
        <SectionHeading
          id="services-how-heading"
          eyebrow="How it works"
          title="One enquiry is all it takes"
          align="center"
        />
        <div className="mt-14 lg:mt-20">
          <ProcessSteps
            steps={[
              { title: "Tell us what you need", text: "Choose a service and share a few details through the enquiry form, WhatsApp or a call." },
              { title: "We understand your plans", text: "Our team speaks with you to understand your family, preferences and priorities." },
              { title: "Move forward together", text: "We agree on the next steps and guide you through the journey ahead." },
            ]}
          />
        </div>
      </Section>

      <Section labelledBy="services-faq-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="services-faq-heading"
              eyebrow="Common questions"
              title="Before you enquire"
              lead="Clear answers on how Shaadi Junction works across India."
            />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <FaqAccordion
              idPrefix="services-faq"
              items={[
                {
                  question: "Can we enquire for just one service instead of all three?",
                  answer:
                    "Yes. You can reach out for Matrimonial Matchmaking, Wedding Planning & Management, or Wedding Vendor Discovery individually — or combine them as your wedding journey progresses.",
                },
                {
                  question: "Does Shaadi Junction work with families across India?",
                  answer:
                    "Yes. Our services are designed for modern Indian couples and families across India, respecting each family's regional customs, rituals and preferences.",
                },
                {
                  question: "Do I need to create an online account or public profile?",
                  answer:
                    "No. Shaadi Junction is a personal, consultation-led service rather than an open profile portal or booking marketplace. Your details are kept private and used only to respond to your enquiry.",
                },
                {
                  question: "What happens after I submit the enquiry form?",
                  answer:
                    "Your enquiry is recorded securely and our team is notified promptly so we can reach out on the mobile number you provide to discuss your requirements.",
                },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
