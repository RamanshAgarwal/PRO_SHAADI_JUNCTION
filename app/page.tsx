import type { Metadata } from "next";
import Link from "next/link";
import { services, site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { HomeHero } from "@/components/sections/HomeHero";
import { CinematicChapters } from "@/components/sections/CinematicChapters";
import { FeatureList } from "@/components/sections/FeatureList";
import { GalleryMosaic, type GalleryItem } from "@/components/sections/GalleryMosaic";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FinalCta } from "@/components/sections/FinalCta";
import { StyleDiscovery } from "@/components/sections/StyleDiscovery";
import { CinematicInterlude } from "@/components/sections/CinematicInterlude";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { GoldenSpotlight, Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("home");

const gallery: GalleryItem[] = [
  { src: editorialMedia.mandap, motif: "mandap", tone: "dusk", alt: "Indian wedding mandap draped in marigold and ivory florals at twilight", label: "Pheras at the mandap" },
  { src: editorialMedia.mehendi, motif: "mehendi", tone: "blush", alt: "Intricate bridal mehendi on the bride's hands with gold bangles", label: "Bridal mehendi" },
  { src: editorialMedia.venue, motif: "venue", tone: "night", alt: "A heritage palace wedding venue illuminated with warm lights at dusk", label: "Heritage venue at dusk" },
  { src: editorialMedia.varmala, motif: "varmala", tone: "champagne", alt: "Bride and groom during the varmala ceremony", label: "Varmala ceremony", objectPosition: "object-top" },
  { src: editorialMedia.bridal, motif: "bridal", tone: "blush", alt: "Editorial portrait of a bride in deep burgundy lehenga and kundan jewellery", label: "Bridal portrait", objectPosition: "object-top" },
  { src: editorialMedia.decor, motif: "toran", tone: "champagne", alt: "Marigold and rose floral décor at the wedding entrance", label: "Marigold décor" },
];

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <HomeHero />

      {/* C. Introduction */}
      <Section id="intro" labelledBy="intro-heading" className="border-t border-champagne-deep/40">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Welcome to {site.name}</p>
            <h2 id="intro-heading" className="mt-4 text-h2">
              Three journeys, <span className="text-burgundy italic">one junction</span>
            </h2>
          </div>
          <div className="space-y-5 text-lead text-ink-muted lg:col-span-7">
            <p>
              An Indian wedding is many journeys at once — finding the right person, bringing two
              families together, and creating a celebration that honours everyone&apos;s traditions.
              Usually, each of these means a different search and a different set of people.
            </p>
            <p>
              {site.name} brings them together. Whether you are at the very beginning and looking
              for a life partner, already planning the ceremonies, or searching for the photographer,
              venue or decorator who feels just right, you can begin with one conversation.
            </p>
            <ul className="flex flex-wrap gap-2.5 pt-3">
              {services.map((s) => {
                const Emblem = serviceEmblems[s.slug];
                return (
                  <li key={s.slug}>
                    <Link
                      href={s.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne-deep/80 bg-pearl/70 px-4 text-sm font-semibold text-ink transition-colors duration-(--duration-quick) hover:border-burgundy/50 hover:text-burgundy"
                    >
                      <Emblem size={18} className="text-burgundy" />
                      {s.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* D. Three core services — Chapter-based editorial journey */}
      <Section tone="pearl" labelledBy="services-heading">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow="A three-chapter wedding journey"
            title="Everything your wedding journey needs"
            lead="Three distinct chapters, each with its own care and expertise — begin with one, or let us walk with you through all three."
            align="center"
          />
          <OrnamentDivider className="mt-8 mb-16 lg:mb-24" />
        </Reveal>
        <CinematicChapters />
      </Section>

      {/* Interactive Wedding Style Discovery */}
      <Section labelledBy="style-heading">
        <Reveal>
          <SectionHeading
            id="style-heading"
            eyebrow="Interactive discovery"
            title="Discover your wedding style"
            lead="Every celebration carries its own rhythm and mood. Explore four wedding aesthetics below to see how Shaadi Junction can support your vision."
            align="center"
          />
        </Reveal>
        <StyleDiscovery />
      </Section>

      {/* Full-Screen Scroll-Scrubbed Cinematic Wedding Interlude */}
      <CinematicInterlude />

      {/* E. Why Shaadi Junction */}
      <GoldenSpotlight className="bg-burgundy-deep">
        <Section tone="burgundy" labelledBy="why-heading" className="bg-transparent! overflow-hidden">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="why-heading"
              tone="dark"
              eyebrow={`Why ${site.name}`}
              title="A personal approach to a once-in-a-lifetime moment"
              lead="We believe a wedding should be guided by people who listen — not by endless listings and forms."
            />
            <ButtonLink href="/about" variant="outline-light" className="mt-9">
              Our story &amp; values
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <FeatureList
              tone="dark"
              items={[
                {
                  title: "One point of contact",
                  text: "Matchmaking, wedding planning and vendor guidance from a single team, so you share your story once rather than three times.",
                },
                {
                  title: "Guided by people, not algorithms",
                  text: "Every enquiry is handled personally. We take time to understand your family, your expectations and what matters most to you.",
                },
                {
                  title: "Respect for every tradition",
                  text: "Indian weddings vary beautifully from family to family. We plan around your customs, rituals and preferences — not a fixed template.",
                },
                {
                  title: "Care with your details",
                  text: "The information you share is used only to respond to your enquiry, as explained in our Privacy Policy.",
                },
              ]}
            />
          </div>
        </div>
      </Section>
      </GoldenSpotlight>

      {/* F. Wedding experience / gallery */}
      <Section labelledBy="gallery-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-heading"
            eyebrow="The wedding experience"
            title="Moments to treasure, details worth planning"
            lead="Rituals, colours, venues and the people you love — the heart of every Indian wedding."
          />
          <ButtonLink href="/portfolio" variant="secondary" className="shrink-0 self-start md:self-auto">
            View Portfolio
          </ButtonLink>
        </div>
        <GalleryMosaic items={gallery} className="mt-12" />
        <p className="mt-5 text-xs text-ink-subtle">
          Representative Indian wedding editorial imagery shown for visual inspiration pending
          approved client photography.
        </p>
      </Section>

      {/* G. How it works */}
      <Section tone="rose" labelledBy="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Starting is simple"
          lead="Whichever service you need, your enquiry follows the same easy path."
          align="center"
        />
        <div className="mt-14 lg:mt-20">
          <ProcessSteps
            steps={[
              { title: "Choose a service", text: "Matchmaking, wedding planning, vendor discovery — or a combination of all three." },
              { title: "Send an enquiry", text: "Use the enquiry form, message us on WhatsApp or give us a call." },
              { title: "Have a conversation", text: "We get in touch to understand your family, your plans and your priorities." },
              { title: "Agree the way forward", text: "Together we decide on the next steps that suit you best." },
            ]}
          />
        </div>
      </Section>

      {/* H. Enquiry */}
      <EnquirySection
        title="Tell us about your wedding plans"
        intro="Share a few details and the service you are interested in. There is no obligation — it is simply the first step in a conversation."
      />

      {/* I. Final CTA */}
      <FinalCta />
    </>
  );
}
