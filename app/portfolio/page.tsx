import type { Metadata } from "next";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGallery, type PortfolioPhoto } from "@/components/sections/PortfolioGallery";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("portfolio");

const ceremonyPhotos: PortfolioPhoto[] = [
  { src: editorialMedia.mandap, alt: "Ornate Indian wedding mandap prepared for sacred rituals", caption: "Sacred Pheras & Mandap", chapter: "Chapter I · Ceremonies" },
  { src: editorialMedia.varmala, alt: "Varmala exchange between bride and groom", caption: "Golden-Hour Varmala", chapter: "Chapter I · Ceremonies", objectPosition: "object-top" },
  { src: editorialMedia.mehendi, alt: "Bride's hands adorned with intricate mehendi", caption: "Bridal Mehendi Artistry", chapter: "Chapter I · Ceremonies" },
  { src: editorialMedia.diyas, alt: "Brass diyas and rose petals glowing in a ceremonial urli", caption: "Evening Aarti & Diyas", chapter: "Chapter I · Ceremonies" },
  { src: editorialMedia.bridal, alt: "Bride in deep burgundy lehenga and kundan jewellery", caption: "Bridal Preparation", chapter: "Chapter I · Ceremonies", objectPosition: "object-top" },
  { src: editorialMedia.celebration, alt: "Families celebrating together with rose petals", caption: "Family Blessings & Joy", chapter: "Chapter I · Ceremonies", objectPosition: "object-top" },
];

const decorPhotos: PortfolioPhoto[] = [
  { src: editorialMedia.venue, alt: "Heritage venue illuminated for the reception", caption: "Illuminated Heritage Courtyard", chapter: "Chapter II · Décor & Venues" },
  { src: editorialMedia.mandap, alt: "Floral mandap draped in ivory and marigold", caption: "Ivory & Marigold Mandap", chapter: "Chapter II · Décor & Venues" },
  { src: editorialMedia.decor, alt: "Marigold-draped entrance arch", caption: "Floral Entrance Archway", chapter: "Chapter II · Décor & Venues" },
];

const portraitPhotos: PortfolioPhoto[] = [
  { src: editorialMedia.bridal, alt: "Bridal portrait in traditional jewellery", caption: "Heritage Bridal Portrait", chapter: "Chapter III · Portraits & Details", objectPosition: "object-top" },
  { src: editorialMedia.mehendi, alt: "Detail of bridal mehendi", caption: "Henna & Heirloom Bangles", chapter: "Chapter III · Portraits & Details" },
  { src: editorialMedia.varmala, alt: "Candid portrait of the couple exchanging garlands", caption: "Couple Portrait", chapter: "Chapter III · Portraits & Details", objectPosition: "object-top" },
  { src: editorialMedia.diyas, alt: "Diyas and rose petals on carved marble steps", caption: "Sangeet Evening Glow", chapter: "Chapter III · Portraits & Details" },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.portfolio.label, href: pages.portfolio.path },
        ]}
        eyebrow="Portfolio & gallery"
        title={
          <>
            Our Indian wedding <span className="text-burgundy italic">portfolio</span>
          </>
        }
        intro={
          <p>
            Explore the {site.name} Indian wedding portfolio — a visual journey through rituals,
            décor, venues and portraits that capture the spirit of the celebrations we help
            families create. Select any photograph to view it in full editorial detail.
          </p>
        }
        actions={
          <ButtonLink href="#ceremonies" size="lg" variant="secondary">
            Browse the Gallery
          </ButtonLink>
        }
        image={{
          src: editorialMedia.venue,
          motif: "venue",
          tone: "dusk",
          alt: "A heritage palace wedding venue glowing at dusk",
          label: "Palace venue at dusk",
        }}
        accent={{
          src: editorialMedia.mehendi,
          motif: "mehendi",
          tone: "blush",
          alt: "Bridal mehendi detail",
          label: "Mehendi",
        }}
      />

      {/* Chapter 1: Ceremonies & rituals */}
      <Section id="ceremonies" tone="pearl" labelledBy="pf-ceremonies-heading">
        <Reveal>
          <SectionHeading
            id="pf-ceremonies-heading"
            eyebrow="Chapter one"
            title="Ceremonies & rituals"
            lead="The sacred and joyful moments at the heart of every Indian wedding."
          />
        </Reveal>
        <PortfolioGallery items={ceremonyPhotos} layout="mosaic" className="mt-12" />
        <p className="mt-6 text-xs text-ink-subtle">
          Note: Representative Indian wedding editorial imagery is shown for visual inspiration
          pending approved client photographs.
        </p>
      </Section>

      {/* Chapter 2: Décor & venues */}
      <Section labelledBy="pf-decor-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              id="pf-decor-heading"
              eyebrow="Chapter two"
              title="Décor & venues"
              lead="Spaces transformed with flowers, light and colour — from intimate courtyards to grand halls."
            />
          </Reveal>
          <div className="lg:col-span-8">
            <PortfolioGallery items={decorPhotos} layout="columns-3" />
          </div>
        </div>
      </Section>

      {/* Chapter 3: Portraits & details */}
      <Section tone="ink" labelledBy="pf-portraits-heading">
        <Reveal>
          <SectionHeading
            id="pf-portraits-heading"
            tone="dark"
            eyebrow="Chapter three"
            title="Portraits & details"
            lead="The jewellery, the henna, the glances — small details that tell a big story."
            align="center"
          />
        </Reveal>
        <PortfolioGallery items={portraitPhotos} layout="columns-4" className="mt-12" />
      </Section>

      <FinalCta
        title={
          <>
            Imagine your celebration <span className="text-gold-light italic">here</span>
          </>
        }
        text="Let us help you plan a wedding as personal and memorable as your story."
        primary={{ href: "/contact#enquiry", label: "Start Planning" }}
        secondary={{ href: "/wedding-planning", label: "Wedding Planning" }}
      />
    </>
  );
}
