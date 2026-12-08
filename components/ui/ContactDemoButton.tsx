"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, MapPinIcon, PhoneIcon } from "./Icons";

/**
 * Demo-friendly clickable Call / Find Us button used ONLY when the
 * corresponding contact detail in `lib/site.ts` is not yet configured.
 *
 * • Preserves existing button styling without disabled appearance.
 * • Portals the toast into the nearest open `<dialog>` (top-layer safe) or `document.body`.
 * • Automatically bypassed once valid `phoneE164` or `mapsUrl` is set in `lib/site.ts`.
 */

const demoMeta = {
  call: {
    message: "Phone contact will be available soon.",
    Icon: PhoneIcon,
  },
  map: {
    message: "Location details will be available soon.",
    Icon: MapPinIcon,
  },
} as const;

export function ContactDemoButton({
  channel,
  className = "",
  ariaLabel,
  children,
}: {
  channel: "call" | "map";
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const { message, Icon } = demoMeta[channel];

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
        data-contact-demo={channel}
        className={`cursor-pointer ${className}`.trim()}
      >
        {children}
      </button>

      {portalTarget
        ? createPortal(
            <div
              role="status"
              aria-live="polite"
              data-contact-toast={channel}
              className="fixed bottom-20 left-1/2 z-[60] flex w-[min(92vw,26rem)] -translate-x-1/2 items-center gap-3 rounded-card border border-gold-light/45 bg-burgundy-ink px-4 py-3.5 text-sm text-ivory shadow-lift lg:bottom-8"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-gold-light">
                <Icon size={18} />
              </span>
              <p className="flex-1 leading-snug">{message}</p>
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
