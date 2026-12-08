import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { formatAddress } from "@/lib/contact";
import { pageMetadata, pages } from "@/lib/pages";
import { Section } from "@/components/ui/Section";
import { ContactAction } from "@/components/ui/ContactAction";
import { ArrowUpRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { Reveal } from "@/components/motion/MotionPrimitives";
import type { ContactChannel } from "@/lib/contact";

export const metadata: Metadata = pageMetadata("contact");

const methods: {
  channel: ContactChannel;
  title: string;
  text: string;
  value: string;
  action: string;
  icon: ReactNode;
}[] = [
  {
    channel: "whatsapp",
    title: "WhatsApp",
    text: "Message us any time and we will reply as soon as we can.",
    value: site.business.whatsappNumber,
    action: "Chat on WhatsApp",
    icon: <WhatsAppIcon size={26} />,
  },
  {
    channel: "call",
    title: "Call",
    text: "Speak with our team about your wedding plans.",
    value: site.business.phoneDisplay,
    action: "Call now",
    icon: <PhoneIcon size={26} />,
  },
  {
    channel: "map",
    title: "Find us",
    text: "Open our location in Google Maps for directions.",
    value: formatAddress(),
    action: "Open in Maps",
    icon: <MapPinIcon size={26} />,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero + direct contact methods */}
      <section className="relative overflow-hidden bg-ivory">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(55%_60%_at_100%_0%,rgb(236_216_209/0.7),transparent_70%)]"
        />
        <div className="relative container-content pt-6 pb-section-sm lg:pt-10">
          <Breadcrumbs
            items={[
              { label: pages.home.label, href: "/" },
              { label: pages.contact.label, href: pages.contact.path },
            ]}
          />
          <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow hero-enter">Get in touch</p>
              <h1 className="hero-enter-1 mt-4 text-h1">
                Contact <span className="text-burgundy italic">Shaadi Junction</span>
              </h1>
            </div>
            <p className="hero-enter-2 text-lead text-ink-muted lg:col-span-5">
              Contact Shaadi Junction about matrimonial matchmaking, wedding planning or wedding
              vendor discovery. Send us an enquiry, message us on WhatsApp or give us a call —
              we would love to hear from you.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
            {methods.map((m, i) => (
              <li key={m.channel} className={`hero-enter-${Math.min(4, i + 2)}`}>
                <ContactAction
                  channel={m.channel}
                  ariaLabel={`${m.action} — ${site.name}`}
                  className="card-lift group flex h-full flex-col rounded-card border border-champagne-deep/60 bg-pearl/70 p-7 hover:border-burgundy/40 hover:bg-ivory hover:shadow-lift sm:p-8"
                >
                  <span className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-burgundy text-gold-light">
                      {m.icon}
                    </span>
                    <ArrowUpRightIcon
                      size={22}
                      className="text-gold-deep transition-transform duration-(--duration-base) ease-elegant group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="mt-6 block font-serif text-h3 text-ink">{m.title}</span>
                  <span className="mt-2 block text-[0.9375rem] text-ink-muted">{m.text}</span>
                  <span className="mt-5 block border-t border-champagne-deep/60 pt-4 text-sm font-semibold break-words text-ink">
                    {m.value}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-burgundy">{m.action}</span>
                </ContactAction>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection
        eyebrow="Send an enquiry"
        title="Tell us how we can help"
        intro="Share as much or as little as you like. The more we know about your plans, the more helpful our first conversation will be."
        variant="advanced"
      />

      {/* Business details */}
      <Section spacing="compact" labelledBy="business-heading">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Business details</p>
            <h2 id="business-heading" className="mt-4 text-h3">
              {site.name}
            </h2>
            <p className="mt-3 text-[0.9375rem] text-ink-muted">
              Matrimonial matchmaking, wedding planning &amp; management and wedding vendor
              discovery.
            </p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-card bg-champagne-deep/60 sm:grid-cols-2 lg:col-span-8">
            {[
              { term: "Registered name", value: site.business.legalName, icon: null },
              { term: "Address", value: formatAddress(), icon: <MapPinIcon size={18} /> },
              { term: "Phone", value: site.business.phoneDisplay, icon: <PhoneIcon size={18} />, channel: "call" as const },
              { term: "Email", value: site.business.email, icon: <MailIcon size={18} />, channel: "email" as const },
              { term: "Business hours", value: site.business.hours, icon: <ClockIcon size={18} /> },
              { term: "Service area", value: site.business.serviceArea, icon: null },
            ].map((row) => (
              <div key={row.term} className="bg-ivory p-6">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                  {row.icon}
                  {row.term}
                </dt>
                <dd className="mt-2 text-[0.9375rem] break-words text-ink">
                  {"channel" in row && row.channel ? (
                    <ContactAction channel={row.channel} className="inline-flex min-h-11 items-center hover:text-burgundy">
                      {row.value}
                    </ContactAction>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>
    </>
  );
}
