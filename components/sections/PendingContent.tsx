import type { ReactNode } from "react";

/**
 * Clearly marked block for content that must come from the client (e.g. the
 * founder story). Visible on purpose so it cannot ship unnoticed.
 */
export function PendingContent({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-pending-content="true"
      className={`rounded-card border border-dashed border-gold-deep/50 bg-pearl/70 p-6 sm:p-8 ${className}`}
    >
      <p className="inline-flex items-center gap-2 rounded-full bg-gold-deep px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-ivory uppercase">
        Client to provide
      </p>
      <p className="mt-4 font-serif text-h4 text-ink">{title}</p>
      <div className="mt-3 space-y-3 text-[0.9375rem] leading-relaxed text-ink-muted">{children}</div>
    </div>
  );
}
