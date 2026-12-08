import { ContactAction } from "@/components/ui/ContactAction";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Inline WhatsApp / Call / Map links — used in the home hero, enquiry
 * sections and the contact page (alongside the footer and mobile action bar).
 */
const channels = [
  { channel: "whatsapp", label: "WhatsApp", Icon: WhatsAppIcon },
  { channel: "call", label: "Call", Icon: PhoneIcon },
  { channel: "map", label: "Map", Icon: MapPinIcon },
] as const;

export function ContactQuickLinks({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const item =
    tone === "dark"
      ? "border-ivory/25 text-ivory hover:border-gold-light hover:text-gold-light"
      : "border-champagne-deep/80 bg-ivory/60 text-burgundy hover:border-burgundy hover:bg-ivory";
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {channels.map(({ channel, label, Icon }) => (
        <li key={channel}>
          <ContactAction
            channel={channel}
            ariaLabel={`${label} Shaadi Junction`}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-(--duration-quick) ${item}`}
          >
            <Icon size={18} />
            {label}
          </ContactAction>
        </li>
      ))}
    </ul>
  );
}
