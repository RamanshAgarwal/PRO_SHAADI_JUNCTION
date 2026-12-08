import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Editorial numbered feature list — large italic serif numerals over a fine
 * rule. Two columns on tablet+, used for benefits and values.
 */
export interface Feature {
  title: string;
  text: ReactNode;
  icon?: ReactNode;
}

export function FeatureList({
  items,
  tone = "light",
  columns = 2,
  numbered = true,
}: {
  items: Feature[];
  tone?: "light" | "dark";
  columns?: 2 | 3;
  numbered?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <ul className={`grid gap-x-12 gap-y-10 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <li key={item.title} className={`border-t pt-6 ${dark ? "border-ivory/20" : "border-champagne-deep/70"}`}>
          <Reveal delay={(i % 3) * 80}>
            <div className="flex items-center gap-4">
              {numbered ? (
                <span
                  aria-hidden
                  className={`font-serif text-3xl leading-none italic ${dark ? "text-gold-light" : "text-gold"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              {item.icon ? (
                <span
                  aria-hidden
                  className={`inline-flex size-11 items-center justify-center rounded-full transition-transform duration-(--duration-base) ease-elegant hover:scale-105 ${dark ? "bg-ivory/10 text-gold-light" : "bg-rose-soft text-burgundy"}`}
                >
                  {item.icon}
                </span>
              ) : null}
            </div>
            <h3 className={`mt-4 font-serif text-h4 ${dark ? "text-ivory" : ""}`}>{item.title}</h3>
            <p className={`mt-2 text-[0.9375rem] leading-relaxed ${dark ? "text-ivory/75" : "text-ink-muted"}`}>
              {item.text}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
