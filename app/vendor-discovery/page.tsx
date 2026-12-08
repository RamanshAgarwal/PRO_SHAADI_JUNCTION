import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import {
  ArrowRightIcon,
  CameraIcon,
  CateringIcon,
  MakeupIcon,
  MarigoldIcon,
  MehendiIcon,
  MusicIcon,
  PalaceIcon,
} from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("vendors");

const categories: { name: string; text: string; icon: ReactNode }[] = [
  { name: "Wedding Photographers", text: "Candid, traditional and cinematic photography and films to preserve every moment.", icon: <CameraIcon size={26} /> },
  { name: "Wedding Venues", text: "Banquet halls, lawns, resorts and heritage properties suited to your guest list.", icon: <PalaceIcon size={26} /> },
  { name: "Decorators", text: "Mandap, stage, floral and lighting décor that brings your theme to life.", icon: <MarigoldIcon size={26} /> },
  { name: "Caterers", text: "Menus that reflect your family's tastes, region and traditions.", icon: <CateringIcon size={26} /> },
  { name: "Makeup Artists", text: "Bridal and family makeup for every ceremony and every look.", icon: <MakeupIcon size={26} /> },
  { name: "Mehendi Artists", text: "Traditional, contemporary and personalised bridal mehendi designs.", icon: <MehendiIcon size={26} /> },
  { name: "Wedding Entertainment", text: "DJs, live bands, dhol, sangeet choreographers and performers.", icon: <MusicIcon size={26} /> },
];

export default function VendorDiscoveryPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.services.label, href: pages.services.path },
          { label: pages.vendors.label, href: pages.vendors.path },
        ]}
        eyebrow="Wedding vendor discovery"
        title={
          <>
            Wedding vendor discovery, <span className="text-burgundy italic">made personal</span>
          </>
        }
        intro={
          <p>
            Our wedding vendor discovery service helps you find photographers, venues, decorators,
            caterers and other wedding professionals who suit your style, location and budget —
            with personal guidance instead of endless searching.
          </p>
        }
        actions={
          <>
            <ButtonLink href="#enquiry" size="lg" arrow>
              Find Wedding Vendors
            </ButtonLink>
            <ButtonLink href="#categories" size="lg" variant="secondary">
              Vendor Categories
            </ButtonLink>
          </>
        }
        image={{
          src: editorialMedia.decor,
          motif: "toran",
          tone: "champagne",
          alt: "Floral décor arranged for an Indian wedding archway",
          label: "Floral décor",
        }}
        accent={{
          src: editorialMedia.venue,
          motif: "venue",
          tone: "night",
          alt: "A heritage wedding venue illuminated at twilight",
          label: "Wedding venue",
        }}
      />

      {/* Introduction */}
      <Section labelledBy="vd-intro-heading" className="border-t border-champagne-deep/40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow">Why vendor discovery</p>
            <h2 id="vd-intro-heading" className="mt-4 text-h2">
              The right people make <span className="text-burgundy italic">all the difference</span>
            </h2>
            <div className="mt-6 space-y-5 text-ink-muted">
              <p>
                Every wedding depends on many people — the photographer who captures your memories,
                the decorator who transforms the venue, the caterer who feeds your guests. Finding
                the right ones can mean weeks of calls, comparisons and uncertainty.
              </p>
              <p>
                With {site.name}, you share your requirements once. We help you understand which
                vendor categories you need, and guide you towards options that match your
                celebration, your city and your budget — so you can decide with confidence.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Reveal variant="mask-image">
              <PhotoFrame
                src={editorialMedia.varmala}
                alt="A wedding couple photographed during the varmala ceremony"
                label="Wedding photography"
                motif="varmala"
                tone="blush"
                shape="arch"
                objectPosition="object-top"
                className="aspect-[3/4] w-full shadow-soft"
                sizes="(min-width: 1024px) 24vw, 50vw"
              />
            </Reveal>
            <Reveal variant="mask-image" delay={120}>
              <PhotoFrame
                src={editorialMedia.venue}
                alt="A beautifully illuminated heritage wedding venue ready for guests"
                label="Venue set-up"
                motif="venue"
                tone="dusk"
                shape="rounded"
                className="mt-10 aspect-[3/4] w-full shadow-soft"
                sizes="(min-width: 1024px) 24vw, 50vw"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Categories */}
      <Section id="categories" tone="pearl" labelledBy="vd-categories-heading">
        <SectionHeading
          id="vd-categories-heading"
          eyebrow="Vendor categories"
          title="Wedding vendors we can help you discover"
          lead="Tell us which categories you need — one, several or all of them."
          align="center"
        />
        <ul className="mt-14 grid overflow-hidden rounded-card border border-champagne-deep/60 bg-champagne-deep/60 [gap:1px] sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.name} className="group bg-ivory p-7 transition-colors duration-(--duration-base) hover:bg-rose-soft/50 sm:p-8">
              <Reveal delay={(i % 4) * 70}>
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-rose-soft text-burgundy transition-colors duration-(--duration-base) group-hover:bg-burgundy group-hover:text-gold-light">
                  {c.icon}
                </span>
                <h3 className="mt-5 font-serif text-h4">{c.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{c.text}</p>
              </Reveal>
            </li>
          ))}
          <li className="flex flex-col justify-between bg-burgundy-deep p-7 text-ivory sm:p-8">
            <div>
              <h3 className="font-serif text-h4 text-ivory">Looking for something else?</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ivory/75">
                Invitations, pandits, attire, transport — tell us what you need.
              </p>
            </div>
            <Link
              href="#enquiry"
              className="group/btn mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-light/50 underline-offset-4 hover:decoration-gold-light"
            >
              Send your requirements
              <ArrowRightIcon size={18} className="transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </li>
        </ul>
      </Section>

      {/* What to share */}
      <Section labelledBy="vd-share-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            id="vd-share-heading"
            eyebrow="Help us help you"
            title="What to tell us about your wedding"
            lead="The more we understand, the better our guidance. You can include these details in the message box of the enquiry form."
            className="lg:col-span-5"
          />
          <dl className="grid gap-px overflow-hidden rounded-card bg-champagne-deep/60 sm:grid-cols-2 lg:col-span-7">
            {[
              ["Wedding date or month", "Even an approximate time of year helps."],
              ["City or location", "Where the celebrations will take place."],
              ["Approximate guest count", "For each main ceremony, if possible."],
              ["Budget range", "A comfortable range for each category."],
              ["Style and preferences", "Traditional, contemporary, intimate or grand."],
              ["Categories needed", "Photographers, décor, catering and more."],
            ].map(([term, desc]) => (
              <div key={term} className="bg-ivory p-6">
                <dt className="font-serif text-h4 text-ink">{term}</dt>
                <dd className="mt-1 text-[0.9375rem] text-ink-muted">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Process */}
      <Section tone="rose" labelledBy="vd-process-heading">
        <SectionHeading
          id="vd-process-heading"
          eyebrow="The process"
          title="How vendor discovery works"
          align="center"
        />
        <div className="mt-14 lg:mt-20">
          <ProcessSteps
            steps={[
              { title: "Share your needs", text: "Tell us your date, location, budget and the vendors you are looking for." },
              { title: "Understand", text: "We discuss your preferences to understand your style and priorities." },
              { title: "Discover", text: "We guide you towards vendor options that suit your celebration." },
              { title: "Decide", text: "You choose the vendors that feel right for your wedding." },
            ]}
          />
        </div>
      </Section>

      <EnquirySection
        eyebrow="Vendor discovery enquiry"
        title="Tell us which vendors you are looking for"
        intro="Share your requirements and we will get in touch to help you discover the right wedding professionals."
        defaultService="vendor-discovery"
      />

      <RelatedServices current="vendor-discovery" />
    </>
  );
}
