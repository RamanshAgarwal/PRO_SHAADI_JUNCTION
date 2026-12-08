import { ContactAction } from "@/components/ui/ContactAction";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Fixed mobile/tablet action bar (hidden ≥1024px). WhatsApp, Call and Map are
 * always one thumb-tap away. Respects the iOS home-indicator safe area; the
 * root layout reserves matching bottom padding so content is never covered.
 */

const actions = [
  { channel: "whatsapp", label: "WhatsApp", Icon: WhatsAppIcon },
  { channel: "call", label: "Call", Icon: PhoneIcon },
  { channel: "map", label: "Map", Icon: MapPinIcon },
] as const;

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-champagne-deep/50 bg-ivory/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(76_20_33/0.25)] lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-3">
        {actions.map(({ channel, label, Icon }, i) => (
          <li key={channel} className={i > 0 ? "border-l border-champagne-deep/40" : ""}>
            <ContactAction
              channel={channel}
              ariaLabel={`${label} Shaadi Junction`}
              className="flex h-full min-h-11 flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold tracking-[0.03em] text-burgundy transition-colors active:bg-pearl"
            >
              <Icon size={21} className={channel === "whatsapp" ? "text-[#1f7a4d]" : ""} />
              {label}
            </ContactAction>
          </li>
        ))}
      </ul>
    </nav>
  );
}
