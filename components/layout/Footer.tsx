import Link from "next/link";
import { services, site } from "@/lib/site";
import { formatAddress } from "@/lib/contact";
import { Logo } from "./Logo";
import { ContactAction } from "@/components/ui/ContactAction";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Site footer (Server Component). Includes WhatsApp, Call and Map links on
 * every page as required, plus navigation, services and contact details.
 * Unconfirmed details render as clearly marked placeholders.
 */

const headingClass = "font-sans text-xs font-semibold tracking-[0.22em] text-gold-light uppercase";
const linkClass =
  "inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-ivory/75 transition-colors duration-(--duration-quick) hover:text-ivory";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-burgundy-ink text-ivory">
      {/* Fine jaali lattice wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,rgb(212_185_138/0.09)_1px,transparent_1.2px)] [background-size:20px_20px]"
      />

      <div className="relative container-content pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/70">
              {site.description}
            </p>
            <p className="mt-5 font-serif text-xl text-gold-light italic">{site.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {(
                [
                  ["whatsapp", "WhatsApp", WhatsAppIcon],
                  ["call", "Call", PhoneIcon],
                  ["map", "Map", MapPinIcon],
                ] as const
              ).map(([channel, label, Icon]) => (
                <ContactAction
                  key={channel}
                  channel={channel}
                  ariaLabel={`${label} Shaadi Junction`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/25 px-4 text-sm font-semibold text-ivory transition-colors duration-(--duration-quick) hover:border-gold-light hover:text-gold-light"
                >
                  <Icon size={18} />
                  {label}
                </ContactAction>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-4">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={site.legal.privacyPolicyHref} className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-4">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Contact</h2>
            <address className="mt-5 space-y-2 text-[0.9375rem] leading-relaxed text-ivory/75 not-italic">
              <p className="flex gap-3">
                <MapPinIcon size={18} className="mt-1 shrink-0 text-gold-light" />
                <span>{formatAddress()}</span>
              </p>
              <p className="flex items-center gap-3">
                <PhoneIcon size={18} className="shrink-0 text-gold-light" />
                <ContactAction channel="call" className="inline-flex min-h-11 items-center hover:text-ivory">
                  {site.business.phoneDisplay}
                </ContactAction>
              </p>
              <p className="flex items-center gap-3">
                <MailIcon size={18} className="shrink-0 text-gold-light" />
                <ContactAction channel="email" className="inline-flex min-h-11 items-center break-all hover:text-ivory">
                  {site.business.email}
                </ContactAction>
              </p>
              <p className="flex gap-3">
                <ClockIcon size={18} className="mt-1 shrink-0 text-gold-light" />
                <span>{site.business.hours}</span>
              </p>
            </address>
          </div>
        </div>

        <OrnamentDivider tone="light" className="mt-14 opacity-70" />

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-ivory/55 sm:flex-row sm:text-left">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <Link
            href={site.legal.privacyPolicyHref}
            className="inline-flex min-h-11 items-center underline decoration-ivory/30 underline-offset-4 hover:text-ivory"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
