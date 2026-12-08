/**
 * Decorative gold ornaments (inline SVG, aria-hidden). Used sparingly as
 * section punctuation — never as wallpaper.
 */

/** Horizontal rule with a central lotus bud and fading arms. */
export function OrnamentDivider({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "light";
}) {
  const color = tone === "gold" ? "text-gold" : "text-gold-light";
  return (
    <div className={`flex items-center justify-center gap-4 ${color} ${className}`} aria-hidden>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-current sm:w-24" />
      <svg viewBox="0 0 40 20" className="h-4 w-8" fill="none" focusable={false}>
        <path
          d="M20 2c3 3.6 3 8.4 0 16-3-7.6-3-12.4 0-16Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M20 18c-3.6-1.4-7.6-4-9.5-8.5 4 .2 7.4 3 9.5 8.5ZM20 18c3.6-1.4 7.6-4 9.5-8.5-4 .2-7.4 3-9.5 8.5Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="12" r="1" fill="currentColor" />
        <circle cx="36" cy="12" r="1" fill="currentColor" />
      </svg>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-current sm:w-24" />
    </div>
  );
}

/** Corner flourish for framed compositions (rotate via className). */
export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden
      focusable={false}
    >
      <path d="M2 46V14C2 7.4 7.4 2 14 2h32" />
      <path d="M8 46V18c0-5.5 4.5-10 10-10h28" opacity=".55" />
      <circle cx="14" cy="14" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
