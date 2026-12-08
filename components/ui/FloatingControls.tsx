"use client";

import { useEffect, useState } from "react";
import { ContactAction } from "./ContactAction";
import { WhatsAppIcon } from "./Icons";

/**
 * Desktop-only floating utility controls (hidden below 1024px where
 * MobileActionBar provides WhatsApp/Call/Map):
 * • Animated Scroll-to-Top button (appears smoothly after scrolling 500px).
 * • Subtle floating WhatsApp quick-access pill (respects placeholder & TrackedLink).
 */
export function FloatingControls() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        setShowTop(window.scrollY > 520);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function scrollToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <div className="fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 lg:flex">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={`tap-target inline-flex size-11 items-center justify-center rounded-full border border-champagne-deep/80 bg-ivory/95 text-burgundy shadow-soft transition-all duration-300 ease-elegant hover:-translate-y-0.5 hover:border-burgundy hover:bg-burgundy hover:text-ivory hover:shadow-lift ${
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>

      <ContactAction
        channel="whatsapp"
        ariaLabel="WhatsApp Shaadi Junction"
        className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold/45 bg-burgundy-ink px-4 text-sm font-semibold text-ivory shadow-lift transition-all duration-300 ease-elegant hover:-translate-y-0.5 hover:border-gold-light hover:bg-burgundy"
      >
        <WhatsAppIcon size={19} className="text-[#45c47f] transition-transform duration-300 group-hover:scale-110" />
        <span>WhatsApp</span>
      </ContactAction>
    </div>
  );
}
