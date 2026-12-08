import type { ElementType, ReactNode } from "react";

/**
 * Section wrapper — controls background tone and vertical rhythm so every page
 * shares the same spacing system.
 */

export type SectionTone = "ivory" | "pearl" | "rose" | "burgundy" | "ink";

const toneClasses: Record<SectionTone, string> = {
  ivory: "bg-ivory text-ink",
  pearl: "bg-pearl text-ink",
  rose: "bg-rose-soft text-ink [&_.eyebrow]:text-burgundy",
  burgundy: "bg-burgundy-deep text-ivory [&_h2]:text-ivory [&_h3]:text-ivory",
  ink: "bg-burgundy-ink text-ivory [&_h2]:text-ivory [&_h3]:text-ivory",
};

const spacingClasses = {
  default: "py-section",
  compact: "py-section-sm",
  none: "",
} as const;

export function Section({
  as: Tag = "section",
  tone = "ivory",
  spacing = "default",
  className = "",
  containerClassName = "",
  contained = true,
  id,
  labelledBy,
  children,
}: {
  as?: ElementType;
  tone?: SectionTone;
  spacing?: keyof typeof spacingClasses;
  className?: string;
  containerClassName?: string;
  /** Wrap children in the standard content container. */
  contained?: boolean;
  id?: string;
  /** id of the heading that names this section (accessibility). */
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={`relative ${toneClasses[tone]} ${spacingClasses[spacing]} ${className}`}
    >
      {contained ? (
        <div className={`container-content ${containerClassName}`}>{children}</div>
      ) : (
        children
      )}
    </Tag>
  );
}

/**
 * Editorial section heading: eyebrow → serif title → optional lead.
 * Renders an h2 by default; pass `as="h1"` only for the single page heading.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  as: Heading = "h2",
  align = "left",
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  /** `dark` when placed on burgundy/ink backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const centered = align === "center";
  const titleSize = Heading === "h1" ? "text-h1" : Heading === "h2" ? "text-h2" : "text-h3";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className={tone === "dark" ? "eyebrow text-gold-light!" : "eyebrow"}>{eyebrow}</p>
      ) : null}
      <Heading
        id={id}
        className={`${eyebrow ? "mt-4" : ""} ${titleSize} ${tone === "dark" ? "text-ivory!" : ""}`}
      >
        {title}
      </Heading>
      {lead ? (
        <div
          className={`mt-5 text-lead ${centered ? "mx-auto" : ""} max-w-prose ${tone === "dark" ? "text-ivory/80" : "text-ink-muted"}`}
        >
          {lead}
        </div>
      ) : null}
    </div>
  );
}
