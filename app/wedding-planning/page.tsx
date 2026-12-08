import type { Metadata } from "next";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon, MandapIcon, SparkleIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryMosaic } from "@/components/sections/GalleryMosaic";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("planning");

const planning = [
  "Wedding concept, theme and style direction",
  "Budget planning and allocation",
  "Timeline and ceremony-wise checklist",
  "Venue guidance and selection support",
  "Vendor shortlisting and coordination",
  "Guest, travel and hospitality planning",
];

const management = [
  "Ceremony-by-ceremony coordination",
  "Vendor management on the day",
  "Running the event timeline",
  "Guest assistance and family support",
  "Handling last-minute changes calmly",
  "A dedicated point of contact for the family",
];

const ceremonies = [
  { name: "Roka & Engagement", text: "The first celebration of two families coming together." },
  { name: "Haldi", text: "A joyful, colourful morning of blessings and laughter." },
  { name: "Mehendi", text: "Music, henna and togetherness before the big day." },
  { name: "Sangeet", text: "An evening of performances, dance and celebration." },
  { name: "Wedding Ceremony", text: "The sacred rituals, planned around your traditions." },
  { name: "Reception", text: "A graceful celebration to welcome the newlyweds." },
];

export default function WeddingPlanningPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.services.label, href: pages.services.path },
          { label: pages.planning.label, href: pages.planning.path },
        ]}
        eyebrow="Wedding planning & management"
        title={
          <>
            Wedding planning and management, <span className="text-burgundy italic">beautifully held</span>
          </>
        }
        intro={
          <p>
            Our wedding planning and management service helps Indian families plan and run a
            celebration that feels personal and calm — from the first budget conversation to the
            final vidaai — so you can be present for every ritual.
          </p>
        }
        actions={
          <>
            <ButtonLink href="#enquiry" size="lg" arrow>
              Plan Your Wedding
            </ButtonLink>
            <ButtonLink href="#ceremonies" size="lg" variant="secondary">
              Ceremonies We Plan
            </ButtonLink>
          </>
        }
        image={{
          src: editorialMedia.mandap,
          motif: "mandap",
          tone: "dusk",
          alt: "A decorated wedding mandap with marigold garlands and soft evening light",
          label: "Decorated mandap",
        }}
        accent={{
          src: editorialMedia.diyas,
          motif: "diya",
          tone: "night",
          alt: "Brass diyas lighting the wedding celebration",
          label: "Diya-lit aisle",
        }}
      />

      {/* Introduction */}
      <Section labelledBy="wp-intro-heading" className="border-t border-champagne-deep/40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why plan with us</p>
            <h2 id="wp-intro-heading" className="mt-4 text-h2">
              Your celebration, <span className="text-burgundy italic">without the stress</span>
            </h2>
          </div>
          <div className="space-y-5 text-lead text-ink-muted lg:col-span-7">
            <p>
              An Indian wedding can span several days, many ceremonies and a long list of people to
              coordinate. Planning it alongside work and family life can be overwhelming — and on
              the day itself, the family is often too busy managing to truly enjoy it.
            </p>
            <p>
              {site.name} takes on the planning and the running of your wedding, shaped around your
              customs, guest list and budget. You make the important decisions; we take care of
              turning them into a celebration that flows.
            </p>
          </div>
        </div>
      </Section>

      {/* Planning vs management */}
      <Section tone="pearl" labelledBy="wp-services-heading">
        <SectionHeading
          id="wp-services-heading"
          eyebrow="What we do"
          title="Planning and management, explained"
          lead="Choose full planning and management, or the support you need most."
          align="center"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[
            {
              title: "Wedding planning",
              subtitle: "Before the wedding",
              icon: <SparkleIcon size={26} />,
              items: planning,
              dark: false,
            },
            {
              title: "Wedding management",
              subtitle: "During the celebrations",
              icon: <MandapIcon size={26} />,
              items: management,
              dark: true,
            },
          ].map((col, idx) => (
            <Reveal key={col.title} delay={idx * 100} className="h-full">
              <div
                className={`card-lift h-full rounded-card p-8 sm:p-10 ${col.dark ? "bg-burgundy-deep text-ivory shadow-lift" : "border border-champagne-deep/60 bg-ivory shadow-soft"}`}
              >
              <div className="flex items-center gap-4">
                <span
                  className={`inline-flex size-12 items-center justify-center rounded-full ${col.dark ? "bg-ivory/10 text-gold-light" : "bg-rose-soft text-burgundy"}`}
                >
                  {col.icon}
                </span>
                <div>
                  <p className={`eyebrow ${col.dark ? "text-gold-light!" : ""}`}>{col.subtitle}</p>
                  <h3 className={`mt-1 font-serif text-h3 ${col.dark ? "text-ivory" : ""}`}>{col.title}</h3>
                </div>
              </div>
              <ul className="mt-8 space-y-3.5">
                {col.items.map((item) => (
                  <li key={item} className={`flex gap-3 ${col.dark ? "text-ivory/85" : "text-ink"}`}>
                    <CheckIcon size={18} className={`mt-1 shrink-0 ${col.dark ? "text-gold-light" : "text-gold-deep"}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Ceremony categories */}
      <Section id="ceremonies" labelledBy="wp-ceremonies-heading">
        <SectionHeading
          id="wp-ceremonies-heading"
          eyebrow="Wedding ceremonies"
          title="Every ceremony, thoughtfully planned"
          lead="From the first roka to the reception, we plan each occasion with its own mood and meaning."
        />
        <ol className="mt-14 grid border-t border-l border-champagne-deep/60 sm:grid-cols-2 lg:grid-cols-3">
          {ceremonies.map((c, i) => (
            <li key={c.name} className="group border-r border-b border-champagne-deep/60 p-7 transition-colors duration-(--duration-base) hover:bg-pearl sm:p-9">
              <Reveal delay={(i % 3) * 80}>
                <span className="font-serif text-lg text-gold italic" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-h3">{c.name}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-muted">{c.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Gallery */}
      <Section tone="pearl" labelledBy="wp-gallery-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="wp-gallery-heading"
            eyebrow="Inspiration"
            title="The look and feel of a well-planned wedding"
          />
          <ButtonLink href="/portfolio" variant="secondary" className="shrink-0 self-start md:self-auto">
            View Portfolio
          </ButtonLink>
        </div>
        <GalleryMosaic
          className="mt-12"
          items={[
            { src: editorialMedia.mandap, motif: "mandap", tone: "dusk", alt: "Floral mandap prepared for the wedding ceremony", label: "Ceremony mandap" },
            { src: editorialMedia.decor, motif: "toran", tone: "champagne", alt: "Marigold strings hanging at the venue entrance", label: "Entrance décor" },
            { src: editorialMedia.mehendi, motif: "mehendi", tone: "blush", alt: "Mehendi ceremony with henna designs", label: "Mehendi ceremony" },
            { src: editorialMedia.diyas, motif: "diya", tone: "night", alt: "Candles and brass diyas at an evening sangeet", label: "Sangeet evening" },
            { src: editorialMedia.venue, motif: "venue", tone: "dusk", alt: "Wedding venue facade illuminated at dusk", label: "Illuminated venue" },
            { src: editorialMedia.varmala, motif: "varmala", tone: "champagne", alt: "Couple during the varmala exchange", label: "Varmala exchange", objectPosition: "object-top" },
          ]}
        />
      </Section>

      {/* Process */}
      <Section tone="rose" labelledBy="wp-process-heading">
        <SectionHeading
          id="wp-process-heading"
          eyebrow="The process"
          title="From first conversation to final ritual"
          align="center"
        />
        <div className="mt-14 lg:mt-20">
          <ProcessSteps
            steps={[
              { title: "Discover", text: "We learn about your family, traditions, dates, guest list and budget." },
              { title: "Plan", text: "A clear plan, timeline and checklist for every ceremony." },
              { title: "Coordinate", text: "Vendors, venues and logistics brought together around your plan." },
              { title: "Celebrate", text: "On the day, we manage the details so your family can enjoy every moment." },
            ]}
          />
        </div>
      </Section>

      <EnquirySection
        eyebrow="Wedding planning enquiry"
        title="Let us plan a celebration your family will cherish"
        intro="Tell us a little about your wedding and we will get in touch to understand your plans."
        defaultService="wedding-planning"
      />

      <RelatedServices current="wedding-planning" />
    </>
  );
}
