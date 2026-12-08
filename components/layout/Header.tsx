import Link from "next/link";
import { services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { Magnetic, ScrollProgressBar } from "@/components/motion/MotionPrimitives";

/**
 * Site header (Server Component). Desktop navigation and the Services
 * dropdown are CSS-only (hover + focus-within), so no client JS is shipped
 * for desktop. The mobile menu is the only interactive island.
 */

const navLinkClass =
  "nav-link-editorial tap-target inline-flex items-center gap-1 px-1 text-[0.9375rem] font-medium text-ink/85 " +
  "transition-colors duration-(--duration-quick) hover:text-burgundy";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-champagne-deep/40 bg-ivory/96 lg:bg-ivory/88 lg:backdrop-blur-sm">
      <div className="container-content flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {site.nav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} className="group relative">
                  <Link href={item.href} className={navLinkClass}>
                    {item.label}
                    <ChevronDownIcon
                      size={16}
                      className="transition-transform duration-(--duration-base) ease-elegant group-focus-within:rotate-180 group-hover:rotate-180"
                    />
                  </Link>
                  <div
                    className="invisible absolute top-full left-1/2 w-[25rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0
                      transition-[opacity,transform,visibility] duration-(--duration-base) ease-elegant
                      group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100
                      group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ul className="rounded-card border border-champagne-deep/50 bg-ivory p-2 shadow-lift">
                      {services.map((service) => {
                        const Emblem = serviceEmblems[service.slug];
                        return (
                          <li key={service.slug}>
                            <Link
                              href={service.href}
                              className="flex gap-4 rounded-soft p-3.5 transition-colors duration-(--duration-quick) hover:bg-pearl focus-visible:bg-pearl"
                            >
                              <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-soft text-burgundy">
                                <Emblem size={22} />
                              </span>
                              <span>
                                <span className="block font-serif text-lg leading-snug font-semibold text-ink">
                                  {service.name}
                                </span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-ink-muted">
                                  {service.summary}
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                      <li className="mt-1 border-t border-champagne-deep/40 px-3.5 pt-3 pb-2">
                        <Link
                          href="/services"
                          className="text-[0.8125rem] font-semibold tracking-[0.04em] text-burgundy underline decoration-gold/60 underline-offset-4 hover:decoration-burgundy"
                        >
                          View all services
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={navLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.12} className="max-sm:hidden">
            <ButtonLink href="/contact#enquiry" size="sm">
              Enquire Now
            </ButtonLink>
          </Magnetic>
          <MobileMenu />
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
