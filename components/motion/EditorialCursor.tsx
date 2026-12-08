"use client";

import { useEffect, useRef } from "react";

/**
 * Refined Desktop Editorial Cursor Follower.
 *
 * • Active ONLY on desktop fine-pointer devices (`(pointer: fine) and (min-width: 1024px)`).
 * • NEVER hides or replaces the native cursor, preserving full usability.
 * • Displays a delicate trailing antique-gold ring that morphs into a crisp
 *   "View" badge over `[data-cursor="view"]` portfolio photography, or gently
 *   expands over `[data-cursor="interactive"]` elements.
 * • Completely disabled on mobile/touch and under `prefers-reduced-motion: reduce`.
 */
export function EditorialCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;

    const el = dotRef.current;
    const label = labelRef.current;
    if (!el || !label) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let active = false;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        curX = targetX;
        curY = targetY;
        el.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const mode = cursorTarget?.dataset.cursor ?? "default";

      if (mode === "view") {
        el.dataset.mode = "view";
        label.textContent = "View";
      } else if (mode === "interactive") {
        el.dataset.mode = "interactive";
        label.textContent = "";
      } else {
        el.dataset.mode = "default";
        label.textContent = "";
      }

      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      active = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      data-mode="default"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden items-center justify-center rounded-full border border-gold/75 opacity-0 transition-[width,height,background-color,border-color,opacity] duration-250 ease-elegant lg:flex
        size-7 bg-transparent
        data-[mode=interactive]:size-10 data-[mode=interactive]:border-burgundy/60 data-[mode=interactive]:bg-burgundy/5
        data-[mode=view]:size-16 data-[mode=view]:border-gold-light/80 data-[mode=view]:bg-burgundy-ink/90 data-[mode=view]:text-ivory data-[mode=view]:shadow-lift"
    >
      <span
        ref={labelRef}
        className="text-[0.6875rem] font-semibold tracking-[0.16em] uppercase"
      />
    </div>
  );
}
