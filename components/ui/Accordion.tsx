"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Polished FAQ accordion with smooth CSS `grid-template-rows` height
 * transition and rotating chevron. Keyboard & screen-reader accessible.
 */
export function FaqAccordion({
  items,
  idPrefix = "faq",
}: {
  items: FaqItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-champagne-deep/65 border-y border-champagne-deep/65">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const btnId = `${idPrefix}-btn-${i}`;
        const panelId = `${idPrefix}-panel-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="group flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
              >
                <span className="font-serif text-h4 text-ink transition-colors group-hover:text-burgundy">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-champagne-deep/80 text-burgundy transition-transform duration-300 ease-elegant ${
                    isOpen ? "rotate-180 border-burgundy/40 bg-rose-soft/60" : "group-hover:border-burgundy/40"
                  }`}
                >
                  <ChevronDownIcon size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-elegant ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-8 text-[0.9375rem] leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
