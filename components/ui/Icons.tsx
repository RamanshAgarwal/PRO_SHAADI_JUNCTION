import type { SVGProps } from "react";

/**
 * Inline SVG icon set (no icon library). All icons are decorative by default
 * (aria-hidden) — pair them with visible text or an aria-label on the parent.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...props }: IconProps): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

export function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable={false}
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.2 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.5 5.5l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3.2 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7.5h16M4 12h16M9 16.5h11" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/* --- Vendor category icons --- */

export function CameraIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M3 8.5h4l1.6-2.5h6.8L17 8.5h4V19H3z" />
      <circle cx="12" cy="13.5" r="3.6" />
      <path d="M18 11h.01" />
    </svg>
  );
}

export function PalaceIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M8 10c0-3 4-4.5 4-6.5 0 2 4 3.5 4 6.5M7 10h10" />
      <path d="M5 21V12h14v9M2.5 21h19" />
      <path d="M10 21v-4a2 2 0 0 1 4 0v4M3 14h2M19 14h2" />
    </svg>
  );
}

export function CateringIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M3 15h18M4.5 15a7.5 7.5 0 0 1 15 0" />
      <path d="M12 7.5V6M10.5 6h3M2.5 18.5h19" />
    </svg>
  );
}

export function MakeupIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <ellipse cx="9" cy="9" rx="5.5" ry="6.5" />
      <path d="M9 15.5V21M6 21h6" />
      <path d="m15.5 20.5 5-9-1.6-.9-5 9z" />
    </svg>
  );
}

export function MehendiIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M12 3c4.5.8 6.5 6.5 4 10.5-2 3.3-7 3.6-8.6.4-1.1-2.3.4-4.6 2.6-4.4 1.7.2 2.3 2.1 1.1 3" />
      <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
      <path d="M5 6.5h.01M19.5 18h.01" />
    </svg>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <ellipse cx="12" cy="12" rx="8.5" ry="5" />
      <path d="M3.5 12v3c0 2.8 3.8 5 8.5 5s8.5-2.2 8.5-5v-3" />
      <path d="M8 7.6v9M16 7.6v9" opacity=".6" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
      <path d="M19 16.5c.2 1.4.8 2 2.2 2.2-1.4.2-2 .8-2.2 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2Z" />
    </svg>
  );
}

/* --- Service emblems: fine-line marks used to distinguish the three services --- */

/** Two rings meeting — matrimonial matchmaking. */
export function RingsIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <circle cx="9" cy="14" r="5.5" />
      <circle cx="15" cy="14" r="5.5" />
      <path d="m13.5 4.5 1.5-2 1.5 2-1.5 2-1.5-2Z" />
    </svg>
  );
}

/** Mandap canopy — wedding planning & management. */
export function MandapIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <path d="M3 9.5C6 9.5 9 7 12 3c3 4 6 6.5 9 6.5" />
      <path d="M3 9.5h18M5 9.5V21M19 9.5V21M3 21h18" />
      <path d="M9 21v-5a3 3 0 0 1 6 0v5" />
    </svg>
  );
}

/** Marigold bloom — vendor discovery (décor, florals, services). */
export function MarigoldIcon(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={props.strokeWidth ?? 1.3}>
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3.5c1.6 1.8 1.6 4 0 6.3-1.6-2.3-1.6-4.5 0-6.3ZM12 20.5c-1.6-1.8-1.6-4 0-6.3 1.6 2.3 1.6 4.5 0 6.3ZM3.5 12c1.8-1.6 4-1.6 6.3 0-2.3 1.6-4.5 1.6-6.3 0ZM20.5 12c-1.8 1.6-4 1.6-6.3 0 2.3-1.6 4.5-1.6 6.3 0Z" />
      <path d="M6 6c2.4.2 3.9 1.7 4.1 4.1C7.7 9.9 6.2 8.4 6 6ZM18 18c-2.4-.2-3.9-1.7-4.1-4.1 2.4.2 3.9 1.7 4.1 4.1ZM18 6c-.2 2.4-1.7 3.9-4.1 4.1.2-2.4 1.7-3.9 4.1-4.1ZM6 18c.2-2.4 1.7-3.9 4.1-4.1-.2 2.4-1.7 3.9-4.1 4.1Z" />
    </svg>
  );
}
