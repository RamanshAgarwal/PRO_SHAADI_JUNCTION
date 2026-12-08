"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Lightweight Silk Curtain Page Transition for Next.js App Router.
 *
 * • Triggers ONLY on internal route changes (not initial load).
 * • Strictly `pointer-events-none` — never blocks clicks, never shows blank
 *   screens, preserves browser back/forward and scroll restoration.
 * • Skipped automatically under `prefers-reduced-motion: reduce`.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raf = requestAnimationFrame(() => setTransitionKey((k) => k + 1));
    const timer = setTimeout(() => setTransitionKey(0), 560);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname]);

  if (transitionKey === 0) return null;

  return (
    <div
      key={transitionKey}
      aria-hidden="true"
      className="sj-route-silk pointer-events-none fixed inset-x-0 top-0 z-50 h-[38vh] origin-top bg-linear-to-b from-burgundy-ink via-burgundy-deep/90 to-transparent"
    />
  );
}
