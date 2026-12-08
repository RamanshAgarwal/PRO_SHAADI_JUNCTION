import type { Metadata } from "next";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { OrnamentDivider } from "@/components/ui/Ornament";
import {
  CheckIcon,
  MandapIcon,
  MarigoldIcon,
  RingsIcon,
  SparkleIcon,
} from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/sections/FeatureList";
import { PendingContent } from "@/components/sections/PendingContent";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.about.label, href: pages.about.path },
        ]}
        eyebrow="Our story"
        title={
          <>
            About <span className="text-burgundy italic">Shaadi Junction</span>
          </>
        }
        intro={
          <p>
            Learn more about Shaadi Junction — an Indian wedding platform created to bring
            matrimonial matchmaking, wedding planning and vendor discovery together with warmth,
            care and deep respect for tradition.
          </p>
        }
        image={{
          src: editorialMedia.celebration,
          motif: "varmala",
          tone: "dusk",
          alt: "Two families celebrating together at an Indian wedding with rose petals",
          label: "Families celebrating together",
          objectPosition: "object-top",
        }}
        accent={{
          src: editorialMedia.diyas,
          motif: "diya",
          tone: "night",
          alt: "Brass diyas lit for a wedding ceremony",
          label: "Diyas",
        }}
      />

      {/* Brand introduction */}
      <Section labelledBy="who-heading" className="border-t border-champagne-deep/40">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-heading" className="mt-4 text-h2">
              A wedding platform built around <span className="text-burgundy italic">families</span>
            </h2>
          </div>
          <div className="space-y-5 text-lead text-ink-muted lg:col-span-7">
            <p>
              In India, a wedding is never just about two people. It brings together parents,
              grandparents, siblings and friends — each with their own hopes, customs and
              memories. {site.name} exists to make that journey feel lighter and more joyful.
            </p>
            <p>
              We combine three services that are usually found in separate places: personal
              matrimonial matchmaking, wedding planning and management, and guidance in
              discovering the right wedding vendors. You can come to us for one, or for all
              three.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* Founder story */}
      <Section tone="pearl" labelledBy="founder-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal variant="mask-image" className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <PhotoFrame
              alt="Portrait of the founder of Shaadi Junction"
              label="Founder portrait"
              motif="diya"
              tone="champagne"
              shape="arch"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 36vw, 24rem"
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <p className="eyebrow">Founder story</p>
            <h2 id="founder-heading" className="mt-4 text-h2">
              How {site.name} began
            </h2>
            <PendingContent title="Approved founder story (150–250 words)" className="mt-8">
              <p>
                This section is reserved for the founder&apos;s story in their own words. To keep it
                authentic, it will be written only from notes supplied and approved by the client.
              </p>
              <p className="font-semibold text-ink">Please share:</p>
              <ul className="space-y-1.5">
                {[
                  "Founder's name and role",
                  "Why Shaadi Junction was started",
                  "Relevant background and experience (only what you wish to publish)",
                  "What families can expect when working with you",
                  "A short personal message to couples and families",
                  "An approved founder photograph",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckIcon size={16} className="mt-1 shrink-0 text-gold-deep" />
                    {item}
                  </li>
                ))}
              </ul>
            </PendingContent>
          </Reveal>
        </div>
      </Section>

      {/* Brand philosophy */}
      <Section labelledBy="philosophy-heading" className="text-center">
        <Reveal variant="scale-in">
          <p className="eyebrow">Our philosophy</p>
          <h2 id="philosophy-heading" className="sr-only">
            Our philosophy
          </h2>
          <p className="mx-auto mt-6 max-w-4xl font-serif text-h2 leading-tight text-ink">
            A wedding is not an event to be managed. It is a{" "}
            <span className="text-burgundy italic">beginning to be honoured</span> — and every family
            deserves to enjoy it.
          </p>
          <OrnamentDivider className="mt-10" />
          <p className="mx-auto mt-10 max-w-2xl text-lead text-ink-muted">
            That belief shapes everything we do: listening before suggesting, respecting each
            family&apos;s way of doing things, and taking care of the details so that you can be
            present for the moments that matter.
          </p>
        </Reveal>
      </Section>

      {/* Mission & vision */}
      <Section tone="burgundy" spacing="compact" labelledBy="mission-heading">
        <h2 id="mission-heading" className="sr-only">
          Mission and vision
        </h2>
        <Reveal className="grid gap-px overflow-hidden rounded-card bg-ivory/15 md:grid-cols-2">
          {[
            {
              label: "Our mission",
              text: "To make the journey to marriage simpler, warmer and more personal for Indian families — from the first introduction to the final ritual.",
            },
            {
              label: "Our vision",
              text: "To be the first place Indian families turn to when a wedding journey begins, trusted for our care, honesty and attention to detail.",
            },
          ].map((item) => (
            <div key={item.label} className="bg-burgundy-deep p-8 sm:p-12">
              <p className="eyebrow text-gold-light!">{item.label}</p>
              <p className="mt-5 font-serif text-h3 leading-snug text-ivory">{item.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* Values */}
      <Section labelledBy="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="Our values"
          title="What guides every conversation"
          lead="These values shape how we work with every family who reaches out to us."
        />
        <div className="mt-14">
          <FeatureList
            columns={3}
            numbered={false}
            items={[
              {
                title: "Warmth",
                icon: <SparkleIcon size={22} />,
                text: "Every family is welcomed with patience and kindness, whatever stage of the journey they are at.",
              },
              {
                title: "Integrity",
                icon: <CheckIcon size={22} />,
                text: "We are honest about what we can do and clear about every next step.",
              },
              {
                title: "Respect for tradition",
                icon: <MandapIcon size={22} />,
                text: "We honour the customs, rituals and preferences that make each family's wedding their own.",
              },
              {
                title: "Discretion",
                icon: <RingsIcon size={22} />,
                text: "Personal details and family matters are handled with care and shared only when needed.",
              },
              {
                title: "Attention to detail",
                icon: <MarigoldIcon size={22} />,
                text: "From the first call to the last ceremony, the small things are never an afterthought.",
              },
              {
                title: "Inclusivity",
                icon: <SparkleIcon size={22} />,
                text: "Indian weddings are wonderfully diverse. We welcome families from every region and community.",
              },
            ]}
          />
        </div>
      </Section>

      {/* Imagery strip */}
      <Section tone="pearl" spacing="compact" labelledBy="moments-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="moments-heading" className="text-h3">
            The moments we care about
          </h2>
          <ButtonLink href="/portfolio" variant="text" arrow>
            See the portfolio
          </ButtonLink>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {(
            [
              [editorialMedia.mehendi, "mehendi", "blush", "Mehendi ceremony details", "rounded", "object-center"],
              [editorialMedia.mandap, "mandap", "dusk", "Wedding mandap décor", "arch", "object-center"],
              [editorialMedia.bridal, "bridal", "champagne", "Bridal jewellery portrait", "arch", "object-top"],
              [editorialMedia.decor, "toran", "blush", "Marigold toran at the entrance", "rounded", "object-center"],
            ] as const
          ).map(([src, motif, tone, alt, shape, objectPosition], idx) => (
            <li key={motif}>
              <Reveal variant="mask-image" delay={idx * 80}>
                <PhotoFrame src={src} alt={alt} motif={motif} tone={tone} shape={shape} objectPosition={objectPosition} className="aspect-[3/4] w-full shadow-soft" sizes="(min-width: 768px) 25vw, 50vw" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        title={
          <>
            We would love to hear <span className="text-gold-light italic">your story</span>
          </>
        }
        text="Tell us where you are in your wedding journey and we will help you take the next step."
        primary={{ href: "/contact#enquiry", label: "Contact Us" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
      />
    </>
  );
}
