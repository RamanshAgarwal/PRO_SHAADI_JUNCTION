import type { ReactNode } from "react";
import { contactHref, isExternalChannel, type ContactChannel } from "@/lib/contact";
import { TrackedLink, type TrackedEvent } from "./TrackedLink";
import { WhatsAppDemoButton } from "./WhatsAppDemoButton";
import { ContactDemoButton } from "./ContactDemoButton";

const channelEvents: Record<ContactChannel, TrackedEvent> = {
  whatsapp: "whatsapp_click",
  call: "call_click",
  map: "map_click",
  email: "email_click",
};

/**
 * A WhatsApp / Call / Map / Email link sourced from lib/site.ts.
 *
 * While the client detail is still a placeholder, this renders a non-interactive
 * element (aria-disabled) instead of a broken or invented link, so previews stay
 * honest. External channels open in a new tab with `noopener noreferrer`.
 *
 * Phase 5 adds click tracking (Vercel Analytics) via the TrackedLink client
 * component without changing this component's API.
 */

export const channelLabels: Record<ContactChannel, string> = {
  whatsapp: "WhatsApp",
  call: "Call",
  map: "Map",
  email: "Email",
};

export function ContactAction({
  channel,
  className = "",
  children,
  ariaLabel,
}: {
  channel: ContactChannel;
  className?: string;
  children: ReactNode;
  /** Accessible name when the visible text is short or icon-only. */
  ariaLabel?: string;
}) {
  const href = contactHref(channel);

  if (!href) {
    if (channel === "whatsapp") {
      return (
        <WhatsAppDemoButton className={className} ariaLabel={ariaLabel}>
          {children}
        </WhatsAppDemoButton>
      );
    }

    if (channel === "call" || channel === "map") {
      return (
        <ContactDemoButton channel={channel} className={className} ariaLabel={ariaLabel}>
          {children}
        </ContactDemoButton>
      );
    }

    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={ariaLabel}
        title="Contact details pending client confirmation"
        data-pending="true"
        className={`${className} cursor-not-allowed opacity-70`}
      >
        {children}
      </span>
    );
  }

  const external = isExternalChannel(channel);
  return (
    <TrackedLink
      href={href}
      event={channelEvents[channel]}
      eventData={{ channel }}
      className={className}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </TrackedLink>
  );
}
