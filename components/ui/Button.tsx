import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Button system. One source of truth for every CTA style so buttons stay
 * consistent across pages. All sizes meet the 44px minimum touch target.
 */

export type ButtonVariant = "primary" | "secondary" | "light" | "outline-light" | "text";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold tracking-[0.04em] " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-(--duration-base) ease-elegant " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-60 " +
  "select-none whitespace-nowrap";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "btn-sheen bg-burgundy text-ivory shadow-soft hover:bg-burgundy-deep hover:shadow-lift hover:-translate-y-px " +
    "active:translate-y-0 focus-visible:outline-burgundy",
  secondary:
    "border border-burgundy/35 text-burgundy bg-transparent hover:border-burgundy hover:bg-burgundy hover:text-ivory " +
    "focus-visible:outline-burgundy",
  light:
    "btn-sheen bg-ivory text-burgundy shadow-soft hover:bg-champagne hover:-translate-y-px active:translate-y-0 " +
    "focus-visible:outline-ivory",
  "outline-light":
    "border border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory/10 focus-visible:outline-ivory",
  text:
    "rounded-none! px-0! text-burgundy underline decoration-gold/60 decoration-1 underline-offset-[6px] " +
    "hover:decoration-burgundy focus-visible:outline-burgundy",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 text-[0.8125rem]",
  md: "min-h-12 px-7 text-sm",
  lg: "min-h-14 px-8 text-[0.9375rem]",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
): string {
  return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();
}

/** Trailing arrow that nudges forward on hover. */
export function ButtonArrow() {
  return (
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
      className="transition-transform duration-(--duration-base) ease-elegant group-hover/btn:translate-x-1"
    >
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

/** Internal navigation styled as a button. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {arrow ? <ButtonArrow /> : null}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
