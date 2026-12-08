import type { Metadata } from "next";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { pageMetadata, pages } from "@/lib/pages";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CheckIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/sections/FeatureList";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("matchmaking");

export default function MatrimonialMatchmakingPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: pages.home.label, href: "/" },
          { label: pages.services.label, href: pages.services.path },
          { label: pages.matchmaking.label, href: pages.matchmaking.path },
        ]}
        eyebrow="Matrimonial matchmaking"
        title={
          <>
            Matrimonial matchmaking service, <span className="text-burgundy italic">guided personally</span>
          </>
        }
        intro={
          <p>
            Our matrimonial matchmaking service helps Indian singles and their families look for a
            compatible life partner through personal, one-to-one guidance — built on
            understanding, discretion and respect for your family&apos;s values.
          </p>
        }
        actions={
          <>
            <ButtonLink href="#enquiry" size="lg" arrow>
              Enquire About Matchmaking
            </ButtonLink>
            <ButtonLink href="#process" size="lg" variant="secondary">
              How It Works
            </ButtonLink>
          </>
        }
        image={{
          src: editorialMedia.varmala,
          motif: "varmala",
          tone: "blush",
          alt: "A smiling bride and groom exchanging varmala garlands",
          label: "Couple exchanging varmala",
          objectPosition: "object-top",
        }}
        accent={{
          src: editorialMedia.bridal,
          motif: "bridal",
          tone: "dusk",
          alt: "Detail of bridal jewellery",
          label: "Bridal detail",
          objectPosition: "object-top",
        }}
      />

      {/* Introduction */}
      <Section labelledBy="mm-intro-heading" className="border-t border-champagne-deep/40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="eyebrow">Matchmaking with a human touch</p>
            <h2 id="mm-intro-heading" className="mt-4 text-h2">
              Finding a partner is personal. <span className="text-burgundy italic">So is our approach.</span>
            </h2>
            <div className="mt-6 space-y-5 text-ink-muted">
              <p>
                Choosing a life partner is one of the most important decisions a person and their
                family will make. It deserves more than scrolling through endless profiles. At{" "}
                {site.name}, matchmaking begins with a conversation — about who you are, how you
                live, what you value and what you hope for in a partner.
              </p>
              <p>
                Families are welcome to be part of the process from the very first conversation,
                and every detail you share is treated with discretion. Our role is to guide and
                introduce thoughtfully; the decisions always remain yours.
              </p>
            </div>
          </div>
          <div className="order-1 grid grid-cols-5 items-end gap-4 lg:order-2 lg:col-span-6">
            <Reveal variant="mask-image" className="col-span-3">
              <PhotoFrame
                src={editorialMedia.celebration}
                alt="Families celebrating together in a warm courtyard setting"
                label="Families celebrating"
                motif="diya"
                tone="champagne"
                shape="arch"
                objectPosition="object-top"
                className="aspect-[3/4] w-full shadow-soft"
                sizes="(min-width: 1024px) 28vw, 60vw"
              />
            </Reveal>
            <Reveal variant="mask-image" delay={120} className="col-span-2">
              <PhotoFrame
                src={editorialMedia.mehendi}
                alt="Close-up of a bride's hands adorned with intricate mehendi"
                label="Mehendi details"
                motif="mehendi"
                tone="blush"
                shape="rounded"
                className="aspect-[3/5] w-full shadow-soft"
                sizes="(min-width: 1024px) 18vw, 40vw"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section tone="pearl" labelledBy="mm-benefits-heading">
        <SectionHeading
          id="mm-benefits-heading"
          eyebrow="Why choose personal matchmaking"
          title="What our matchmaking service offers"
          lead="A considered, respectful way to search for the right person."
        />
        <div className="mt-14">
          <FeatureList
            columns={3}
            items={[
              { title: "One-to-one consultation", text: "A personal conversation to understand your background, lifestyle and expectations." },
              { title: "Family involvement welcome", text: "Parents and family members can take part as much as you would like them to." },
              { title: "Compatibility beyond a checklist", text: "We consider values, outlook and family culture — not only a list of criteria." },
              { title: "Discretion throughout", text: "Your details are handled privately and shared only with your agreement." },
              { title: "Thoughtful introductions", text: "Introductions are suggested with care, with the reasons explained." },
              { title: "Guidance at every step", text: "Support and advice as conversations between families progress." },
            ]}
          />
        </div>
      </Section>

      {/* Process */}
      <Section id="process" labelledBy="mm-process-heading">
        <SectionHeading
          id="mm-process-heading"
          eyebrow="The process"
          title="How matchmaking works with us"
          lead="A clear, unhurried process that keeps you and your family in control."
          align="center"
        />
        <div className="mt-14 lg:mt-20">
          <ProcessSteps
            steps={[
              { title: "Enquire", text: "Send an enquiry or reach us on WhatsApp or by phone." },
              { title: "Consultation", text: "We speak with you and your family to understand your story." },
              { title: "Preferences", text: "Together we define what matters most in a life partner." },
              { title: "Introductions", text: "Suitable introductions are shared thoughtfully and privately." },
              { title: "Next steps", text: "Families connect and decide how they would like to proceed." },
            ]}
          />
        </div>
      </Section>

      {/* Trust */}
      <Section tone="burgundy" labelledBy="mm-trust-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            id="mm-trust-heading"
            tone="dark"
            eyebrow="Our commitment"
            title="Built on trust, honesty and respect"
            lead="Marriage is a lifelong commitment. We hold ourselves to these principles in every conversation."
            className="lg:col-span-5"
          />
          <ul className="space-y-6 lg:col-span-7">
            {[
              ["Honest guidance", "We will never pressure you or promise outcomes we cannot guarantee. Every match is a decision for you and your family."],
              ["Your privacy matters", "Personal and family information is used only to support your search and is never displayed publicly."],
              ["Respect for your choices", "Your preferences, pace and decisions are always respected — including the decision to pause."],
              ["A personal service", `${site.name} offers personal matchmaking guidance. It is not an online profile-browsing website, so your details are never put on public display.`],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-4 border-b border-ivory/15 pb-6 last:border-0 last:pb-0">
                <span className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-gold-light">
                  <CheckIcon size={16} />
                </span>
                <div>
                  <h3 className="font-serif text-h4 text-ivory">{title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ivory/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <EnquirySection
        eyebrow="Matchmaking enquiry"
        title="Begin your search with a conversation"
        intro="Share a few details and we will get in touch to understand what you and your family are looking for."
        defaultService="matrimonial-matchmaking"
      />

      <RelatedServices current="matrimonial-matchmaking" />
    </>
  );
}
