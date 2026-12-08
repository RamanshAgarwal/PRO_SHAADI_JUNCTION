"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { ContactAction } from "@/components/ui/ContactAction";
import { buttonClasses } from "@/components/ui/Button";
import { CloseIcon, MapPinIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Mobile navigation (Client Component — one of the three permitted islands).
 * Built on the native <dialog> element: modal focus trapping, Escape-to-close
 * and inert background come from the browser. Closes on navigation and on
 * backdrop click; locks page scroll while open.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close when the route changes (state derived during render, per React docs).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const linkClass = (href: string) =>
    `flex min-h-12 items-center justify-between font-serif text-[1.75rem] leading-tight transition-colors duration-(--duration-quick) ${
      isActive(href) ? "text-burgundy italic" : "text-ink hover:text-burgundy"
    }`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="tap-target -mr-2 inline-flex items-center justify-center rounded-full text-ink transition-colors hover:bg-pearl lg:hidden"
      >
        <MenuIcon size={26} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false); // backdrop click
        }}
        className="mobile-menu m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto border-0 bg-ivory p-0 text-ink backdrop:bg-burgundy-ink/50 backdrop:backdrop-blur-sm lg:hidden"
      >
        {open ? (
        <div className="flex min-h-full flex-col">
          <div className="flex h-[4.5rem] items-center justify-between border-b border-champagne-deep/40 px-5">
            <Logo href={null} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="tap-target -mr-2 inline-flex items-center justify-center rounded-full transition-colors hover:bg-pearl"
            >
              <CloseIcon size={26} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 px-6 pt-6 pb-8">
            <ul className="space-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={linkClass(item.href)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.href === "/services" ? (
                    <ul className="mt-1 mb-3 space-y-0.5 border-l border-gold/40 pl-4">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={s.href}
                            aria-current={pathname === s.href ? "page" : undefined}
                            onClick={() => setOpen(false)}
                            className={`flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors ${
                              isActive(s.href) ? "text-burgundy" : "text-ink-muted hover:text-burgundy"
                            }`}
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>

            <Link
              href="/contact#enquiry"
              onClick={() => setOpen(false)}
              className={buttonClasses("primary", "lg", "mt-8 w-full")}
            >
              Enquire Now
            </Link>
          </nav>

          <div className="border-t border-champagne-deep/40 bg-pearl px-6 py-6">
            <p className="eyebrow">Reach us directly</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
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
                  className="flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-card border border-champagne-deep/60 bg-ivory text-xs font-semibold text-burgundy"
                >
                  <Icon size={20} />
                  {label}
                </ContactAction>
              ))}
            </div>
          </div>
        </div>
        ) : null}
      </dialog>
    </>
  );
}
