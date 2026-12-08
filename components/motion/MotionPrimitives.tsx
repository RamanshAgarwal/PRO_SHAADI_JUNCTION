"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LogoMark } from "@/components/layout/Logo";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Shared module-level IntersectionObserver for all <Reveal> instances.
 * Lazily created on first mount, prevents duplicate observations via a Set,
 * and disconnects automatically when the last Reveal unmounts.
 */
let sharedRevealObserver: IntersectionObserver | null = null;
const observedRevealElements = new Set<HTMLElement>();

function getSharedRevealObserver(): IntersectionObserver {
  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight;
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.dataset.reveal = "visible";
          } else {
            const rect = entry.boundingClientRect;
            // Reset instantaneously only once completely outside the viewport so
            // scrolling back up or down replays the reveal cleanly.
            if (rect.top > vh + 40 || rect.bottom < -40) {
              target.dataset.reveal = "hidden";
            }
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
  }
  return sharedRevealObserver;
}

function observeRevealElement(el: HTMLElement): void {
  if (observedRevealElements.has(el)) return;
  observedRevealElements.add(el);
  getSharedRevealObserver().observe(el);
}

function unobserveRevealElement(el: HTMLElement): void {
  if (!observedRevealElements.delete(el)) return;
  sharedRevealObserver?.unobserve(el);
  if (observedRevealElements.size === 0 && sharedRevealObserver) {
    sharedRevealObserver.disconnect();
    sharedRevealObserver = null;
  }
}

/**
 * Bidirectional scroll-triggered editorial reveal using a single shared
 * IntersectionObserver across all mounted Reveal instances.
 *
 * • SSR defaults to `data-reveal="visible"`, so content is NEVER permanently
 *   hidden if JS fails or `prefers-reduced-motion: reduce` is active.
 * • Off-screen elements arm to `data-reveal="hidden"` instantaneously (0ms,
 *   `transition: none`), then smoothly animate to `visible` when scrolling into
 *   view (both scrolling down AND scrolling back up!).
 */
export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: "fade-up" | "mask-image" | "arch-reveal" | "scale-in" | "slide-left" | "slide-right";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    // Immediately arm off-screen elements via DOM attribute (0ms, no React re-render delay)
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top >= vh * 0.96 || rect.bottom <= 0) {
      el.dataset.reveal = "hidden";
    }

    observeRevealElement(el);

    return () => {
      unobserveRevealElement(el);
      el.dataset.reveal = "visible";
    };
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      data-reveal="visible"
      data-variant={variant}
      style={style}
      className={`sj-reveal ${className}`.trim()}
    >
      {children}
    </div>
  );
}

/**
 * Restrained desktop-only scroll parallax layer (clamped to ±maxOffset px).
 * Uses transform: translate3d on GPU; completely inert on mobile & reduced motion.
 */
export function ParallaxLayer({
  children,
  speed = 0.08,
  maxOffset = 32,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  maxOffset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -140 || rect.top > vh + 140) return;
      const centerDelta = rect.top + rect.height / 2 - vh / 2;
      const raw = -centerDelta * speed;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, raw));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.transform = "";
    };
  }, [speed, maxOffset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Subtle magnetic hover pull on desktop fine pointers (max ±6px).
 * Never interferes with clicks, touch devices, or keyboard focus.
 */
export function Magnetic({
  children,
  strength = 0.16,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  function handleMove(e: React.PointerEvent<HTMLSpanElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const cx = Math.max(-6, Math.min(6, dx));
    const cy = Math.max(-5, Math.min(5, dy));
    el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (el) el.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex transition-transform duration-300 ease-elegant ${className}`.trim()}
    >
      {children}
    </span>
  );
}

/**
 * Hairline 2px antique-gold scroll progress bar tucked beneath the sticky header.
 * Appears gently once the visitor scrolls past the opening viewport.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      bar.style.opacity = scrollTop > 60 ? "1" : "0";
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-linear-to-r from-gold via-burgundy to-gold opacity-0 transition-opacity duration-300"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

/**
 * Subtle desktop-only 3D perspective tilt card (clamped to ±maxTilt deg).
 * Completely inert on touch devices and when `prefers-reduced-motion: reduce`.
 */
export function TiltCard({
  children,
  maxTilt = 5,
  className = "",
}: {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = px * maxTilt * 2;
    const rotX = -py * maxTilt * 2;
    el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`transition-transform duration-300 ease-elegant will-change-transform ${className}`.trim()}
    >
      {children}
    </div>
  );
}

/**
 * Subtle pointer-reactive warm golden ambient glow on dark burgundy surfaces.
 * Desktop fine-pointer only; completely inert on mobile & reduced motion.
 */
export function GoldenSpotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const glowRef = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const glow = glowRef.current;
    if (!glow) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.opacity = "1";
    glow.style.background = `radial-gradient(520px circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgb(212 185 138 / 0.16), transparent 65%)`;
  }

  function handleLeave() {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative overflow-hidden ${className}`.trim()}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Split two-panel silk curtain opening beat on homepage load & refresh.
 * • Two deep-burgundy silk panels with an antique-gold center seam part smoothly.
 * • Skippable at any moment via the "Skip intro" button or Escape key.
 * • Backdrop panels are `pointer-events-none` so the page is never blocked.
 * • Automatically skipped when `prefers-reduced-motion: reduce` is enabled.
 */
export function HeroBrandReveal() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const r = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(r);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    const timer = setTimeout(() => setVisible(false), 1120);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Opening brand reveal"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Left silk panel */}
      <div
        aria-hidden="true"
        className="sj-curtain-left absolute inset-y-0 left-0 w-1/2 border-r border-gold-light/40 bg-burgundy-ink"
      />
      {/* Right silk panel */}
      <div
        aria-hidden="true"
        className="sj-curtain-right absolute inset-y-0 right-0 w-1/2 border-l border-gold-light/40 bg-burgundy-ink"
      />
      {/* Center brand mark & wordmark */}
      <div
        aria-hidden="true"
        className="sj-curtain-emblem absolute inset-0 flex flex-col items-center justify-center text-ivory"
      >
        <LogoMark tone="light" className="h-16 w-auto" />
        <p className="mt-4 font-serif text-3xl tracking-[0.04em] text-ivory sm:text-4xl">
          Shaadi <span className="text-gold-light italic">Junction</span>
        </p>
        <p className="mt-2 font-sans text-[0.7rem] font-semibold tracking-[0.28em] text-gold-light/85 uppercase">
          Indian Wedding Platform
        </p>
      </div>
      {/* Accessible skip control */}
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="pointer-events-auto absolute right-6 bottom-6 min-h-11 rounded-full border border-gold-light/40 bg-burgundy-ink/80 px-4 text-xs font-semibold tracking-[0.14em] text-ivory/90 uppercase transition-colors hover:border-gold-light hover:text-ivory"
      >
        Skip intro
      </button>
    </div>
  );
}
