"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";

/**
 * TrackedLink (Client Component — 3rd of 3 permitted client islands).
 * Fires a cookieless Vercel Analytics custom event when a visitor clicks
 * WhatsApp, Call, or Map links. Never blocks navigation.
 */

export type TrackedEvent = "whatsapp_click" | "call_click" | "map_click" | "email_click";

type TrackedLinkProps = ComponentProps<"a"> & {
  event: TrackedEvent;
  eventData?: Record<string, string>;
};

export function TrackedLink({ event, eventData, onClick, ...props }: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        try {
          track(event, eventData);
        } catch {
          // Analytics is only active on Vercel; ignore safely elsewhere
        }
        onClick?.(e);
      }}
    />
  );
}
