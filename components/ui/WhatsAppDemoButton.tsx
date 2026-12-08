"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, WhatsAppIcon } from "./Icons";

/**
 * Demo-friendly clickable WhatsApp button used ONLY when `site.business.whatsappNumber`
 * in `lib/site.ts` is not yet configured.
 *
 * • Preserves the exact styling of every WhatsApp button without disabled styling.
 * • Shows a clear, accessible toast notice ("WhatsApp contact will be available soon.")
 *   rendered into the nearest open `<dialog>` (top-layer safe) or `document.body`.
 * • Once a valid WhatsApp number is configured in `lib/site.ts`, `ContactAction`
 *   automatically switches to the live `https://wa.me/...` link.
 */

const DEMO_MESSAGE = "WhatsApp contact will be available soon.";

export function WhatsAppDemoButton({
  className = "",
  ariaLabel,
  children,
}: {
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);

  useEffect(() => {
    if (!portalTarget) return;
    const timer = setTimeout(() => setPortalTarget(null), 4000);
    return () => clearTimeout(timer);
  }, [portalTarget]);

  function handleClick() {
    const openDialog = btnRef.current?.closest("dialog[open]");
    setPortalTarget(openDialog ?? document.body);
  }

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        data-whatsapp-demo="true"
        className={`cursor-pointer ${className}`.trim()}
      >
        {children}
      </button>

      {portalTarget
        ? createPortal(
            <div
              role="status"
              aria-live="polite"
              data-whatsapp-toast="true"
              className="fixed bottom-20 left-1/2 z-[60] flex w-[min(92vw,26rem)] -translate-x-1/2 items-center gap-3 rounded-card border border-gold-light/45 bg-burgundy-ink px-4 py-3.5 text-sm text-ivory shadow-lift lg:bottom-8"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-[#45c47f]">
                <WhatsAppIcon size={18} />
              </span>
              <p className="flex-1 leading-snug">{DEMO_MESSAGE}</p>
              <button
                type="button"
                onClick={() => setPortalTarget(null)}
                aria-label="Dismiss notification"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ivory/75 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <CloseIcon size={16} />
              </button>
            </div>,
            portalTarget,
          )
        : null}
    </>
  );
}
