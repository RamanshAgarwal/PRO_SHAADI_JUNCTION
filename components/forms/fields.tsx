import type { ComponentProps, ReactNode } from "react";

/**
 * Presentational form controls shared by every enquiry form.
 * No state or hooks here — the enquiry form (Client Component, Phase 4) owns
 * behaviour. Labels, hints and errors are wired with aria-describedby.
 */

const controlBase =
  "block w-full rounded-soft border bg-white/80 px-4 text-base text-ink placeholder:text-ink-subtle/80 " +
  "transition-[border-color,box-shadow,background-color] duration-(--duration-quick) ease-elegant " +
  "hover:border-champagne-deep focus:border-burgundy focus:bg-white focus:outline-none " +
  "focus:ring-3 focus:ring-burgundy/15 disabled:cursor-not-allowed disabled:opacity-60";

function stateClasses(invalid?: boolean) {
  return invalid ? "border-error/70 focus:border-error focus:ring-error/15" : "border-champagne-deep/70";
}

export function describedBy(id: string, hint?: ReactNode, error?: ReactNode): string | undefined {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function Field({
  id,
  label,
  required,
  optionalLabel = "Optional",
  hint,
  error,
  children,
  className = "",
}: {
  id: string;
  label: ReactNode;
  required?: boolean;
  optionalLabel?: string;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        <span>
          {label}
          {required ? (
            <span className="ml-0.5 text-burgundy" aria-hidden>
              *
            </span>
          ) : null}
        </span>
        {!required ? <span className="text-xs font-normal text-ink-subtle">{optionalLabel}</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-subtle">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = ComponentProps<"input"> & { invalid?: boolean };

export function Input({ invalid, className = "", ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={`${controlBase} ${stateClasses(invalid)} min-h-12 ${className}`}
      {...props}
    />
  );
}

type TextareaProps = ComponentProps<"textarea"> & { invalid?: boolean };

export function Textarea({ invalid, className = "", rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={invalid || undefined}
      className={`${controlBase} ${stateClasses(invalid)} resize-y py-3 leading-relaxed ${className}`}
      {...props}
    />
  );
}

type SelectProps = ComponentProps<"select"> & { invalid?: boolean };

export function Select({ invalid, className = "", children, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={`${controlBase} ${stateClasses(invalid)} min-h-12 cursor-pointer appearance-none pr-11 ${className}`}
        {...props}
      >
        {children}
      </select>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        focusable={false}
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-burgundy"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: ReactNode;
  invalid?: boolean;
  error?: ReactNode;
};

/** Native checkbox (keyboard + screen-reader friendly) with brand styling. */
export function Checkbox({ id, label, invalid, error, className = "", ...props }: CheckboxProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-muted">
        <span className="relative mt-0.5 inline-flex size-6 shrink-0 items-center justify-center">
          <input
            id={id}
            type="checkbox"
            aria-invalid={invalid || undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`peer size-6 cursor-pointer appearance-none rounded-[0.3rem] border bg-white/80 transition-colors duration-(--duration-quick)
              checked:border-burgundy checked:bg-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy
              ${invalid ? "border-error/70" : "border-champagne-deep group-hover:border-burgundy/60"}`}
            {...props}
          />
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            focusable={false}
            className="pointer-events-none absolute text-ivory opacity-0 transition-opacity peer-checked:opacity-100"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 pl-9 text-xs font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
