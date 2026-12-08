import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Shaadi Junction logo system (inline SVG + live serif wordmark).
 *
 * The mark: an ogee mandap arch drawn as two paths that rise and meet at a
 * single bindu — the "junction" of two families — framing two interlocking
 * rings. The same geometry is exported to brand/logo/ in Phase 7.
 */

type Tone = "color" | "dark" | "light";

const toneClasses: Record<Tone, { arch: string; rings: string; word: string; accent: string }> = {
  color: {
    arch: "text-gold",
    rings: "text-burgundy",
    word: "text-ink",
    accent: "text-burgundy",
  },
  dark: { arch: "text-ink", rings: "text-ink", word: "text-ink", accent: "text-ink" },
  light: {
    arch: "text-gold-light",
    rings: "text-ivory",
    word: "text-ivory",
    accent: "text-ivory",
  },
};

export function LogoMark({
  tone = "color",
  className = "h-11 w-auto",
  title,
}: {
  tone?: Tone;
  className?: string;
  /** Provide only when the mark is used on its own (it then becomes an image). */
  title?: string;
}) {
  const t = toneClasses[tone];
  return (
    <svg
      viewBox="0 0 40 48"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable={false}
    >
      <g className={t.arch} stroke="currentColor" strokeWidth="1.5">
        <path d="M6 46V24C6 15 13 11 20 5c7 6 14 10 14 19v22" />
        <path d="M12 46V26c0-6 4-9 8-14 4 5 8 8 8 14v20" />
        <path d="M3 46h34" />
      </g>
      <circle className={t.arch} cx="20" cy="1.9" r="1.5" fill="currentColor" />
      <g className={t.rings} stroke="currentColor" strokeWidth="1.4">
        <circle cx="18.1" cy="35" r="3.6" />
        <circle cx="21.9" cy="35" r="3.6" />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "color",
  layout = "horizontal",
  href = "/",
  className = "",
}: {
  tone?: Tone;
  layout?: "horizontal" | "stacked";
  /** Pass `null` to render without a link. */
  href?: string | null;
  className?: string;
}) {
  const t = toneClasses[tone];
  const stacked = layout === "stacked";

  const content = (
    <span
      className={`inline-flex items-center ${stacked ? "flex-col gap-2 text-center" : "gap-3"} ${className}`}
    >
      <LogoMark tone={tone} className={stacked ? "h-16 w-auto" : "h-10 w-auto sm:h-11"} />
      <span className={`font-serif leading-none ${t.word}`}>
        <span
          className={`block font-medium tracking-[0.01em] whitespace-nowrap ${stacked ? "text-[2rem]" : "text-[1.5rem] sm:text-[1.65rem]"}`}
        >
          Shaadi <span className={`italic ${t.accent}`}>Junction</span>
        </span>
      </span>
    </span>
  );

  if (href === null) return content;

  return (
    <Link
      href={href}
      aria-label={`${site.name} — home`}
      className="tap-target inline-flex items-center rounded-soft"
    >
      {content}
    </Link>
  );
}
