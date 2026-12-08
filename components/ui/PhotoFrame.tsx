import Image from "next/image";
import { MotifArt, type Motif } from "./MotifArt";

/**
 * PhotoFrame — the single image primitive for the whole site.
 *
 * • With `src`: renders an optimised next/image photograph, cropped to shape,
 *   with a subtle editorial hover zoom transition.
 * • Without `src`: renders an art-directed placeholder (tonal gradient, jaali
 *   lattice, fine-line wedding motif and a discreet replacement label) — used
 *   where genuine client assets must not be fabricated (e.g. Founder portrait).
 *
 * Swapping in a real client photograph is a one-prop change in `lib/media.ts`
 * or at the call site: alt text, crop, shape and hover behaviour stay identical.
 */

export type FrameShape = "arch" | "rounded" | "rect" | "circle";
export type FrameTone = "dusk" | "blush" | "champagne" | "night";

const shapeClasses: Record<FrameShape, string> = {
  arch: "rounded-arch",
  rounded: "rounded-card",
  rect: "rounded-none",
  circle: "rounded-full",
};

const toneStyles: Record<FrameTone, { bg: string; art: string; chip: string; inset: string }> = {
  dusk: {
    bg: "art-dusk",
    art: "text-gold-light",
    chip: "bg-burgundy-ink/45 text-ivory/90 ring-ivory/15",
    inset: "border-gold-light/35",
  },
  night: {
    bg: "art-night",
    art: "text-gold-light",
    chip: "bg-black/30 text-ivory/90 ring-ivory/15",
    inset: "border-gold-light/30",
  },
  blush: {
    bg: "art-blush",
    art: "text-burgundy/70",
    chip: "bg-ivory/75 text-burgundy ring-burgundy/10",
    inset: "border-burgundy/20",
  },
  champagne: {
    bg: "art-champagne",
    art: "text-gold-deep/80",
    chip: "bg-ivory/75 text-gold-deep ring-gold-deep/15",
    inset: "border-gold-deep/25",
  },
};

export function PhotoFrame({
  alt,
  src,
  motif = "mandap",
  tone = "dusk",
  shape = "rounded",
  className = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  label,
  inset = true,
  objectPosition = "object-center",
}: {
  /** Describes the photograph — used as alt text (real) or aria-label (placeholder). */
  alt: string;
  /** Photograph path or static import. Omit to show the art-directed placeholder. */
  src?: string | import("next/image").StaticImageData;
  motif?: Motif;
  tone?: FrameTone;
  shape?: FrameShape;
  /** Sizing/aspect classes, e.g. "aspect-[4/5] w-full". */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Short replacement brief shown on the placeholder chip (only when `src` is absent). */
  label?: string;
  /** Thin inset outline echoing the frame shape. */
  inset?: boolean;
  /** Tailwind object-position class for portraits (e.g. "object-top"). */
  objectPosition?: string;
}) {
  const t = toneStyles[tone];
  const shapeClass = shapeClasses[shape];
  const posClass = /\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative";

  if (src) {
    return (
      <div
        className={`group/photo ${posClass} isolate overflow-hidden bg-pearl ${shapeClass} ${className}`.trim()}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={priority ? 75 : 68}
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className={`object-cover ${objectPosition} transition-transform duration-(--duration-slow) ease-elegant group-hover/photo:scale-[1.045]`}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-burgundy-ink/25 via-transparent to-transparent opacity-60 transition-opacity duration-(--duration-base) ease-elegant group-hover/photo:opacity-35"
        />
        {inset ? (
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-2.5 border border-ivory/45 transition-colors duration-(--duration-base) group-hover/photo:border-gold-light/70 sm:inset-3 ${shapeClass}`}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder image)`}
      data-placeholder-image="true"
      className={`${posClass} isolate overflow-hidden ${shapeClass} ${t.bg} ${className}`.trim()}
    >
      <MotifArt
        motif={motif}
        className={`absolute inset-x-[12%] bottom-[11%] mx-auto h-auto max-h-[72%] w-[76%] max-w-[22rem] ${t.art}`}
      />
      {inset ? (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-2.5 border sm:inset-3 ${t.inset} ${shapeClass}`}
        />
      ) : null}
      <span
        aria-hidden
        className={`absolute bottom-4 left-1/2 inline-flex max-w-[85%] -translate-x-1/2 items-center gap-1.5 truncate rounded-full px-3 py-1 text-[0.6875rem] font-medium tracking-[0.06em] ring-1 backdrop-blur-sm sm:bottom-5 ${t.chip}`}
      >
        <svg
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          focusable={false}
          className="shrink-0"
        >
          <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
          <circle cx="12" cy="13" r="3.2" />
        </svg>
        <span className="truncate">Photo: {label ?? alt}</span>
      </span>
    </div>
  );
}
