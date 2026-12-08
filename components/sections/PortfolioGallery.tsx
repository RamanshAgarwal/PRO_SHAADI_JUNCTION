"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/MotionPrimitives";
import type { FrameShape } from "@/components/ui/PhotoFrame";

/**
 * Interactive Editorial Wedding Gallery + Lightbox.
 *
 * • Staggered masked image reveals on scroll (`Reveal variant="mask-image"`).
 * • Refined hover zoom + discreet editorial caption glide on hover.
 * • Clicking any photograph opens a full-screen native `<dialog>` lightbox
 *   with ArrowLeft / ArrowRight / Escape keyboard navigation, image counter,
 *   and smooth open/close transitions.
 */

export interface PortfolioPhoto {
  src: string;
  alt: string;
  caption: string;
  chapter: string;
  objectPosition?: string;
}

const mosaicPattern: { span: string; shape: FrameShape; sizes: string }[] = [
  { span: "col-span-2 row-span-2 md:col-span-3 md:row-span-2", shape: "arch", sizes: "(min-width: 768px) 46vw, 90vw" },
  { span: "col-span-1 row-span-1 md:col-span-3 md:row-span-1", shape: "rounded", sizes: "(min-width: 768px) 46vw, 44vw" },
  { span: "col-span-1 row-span-1 md:col-span-3 md:row-span-1", shape: "rounded", sizes: "(min-width: 768px) 46vw, 44vw" },
  { span: "col-span-1 row-span-2 md:col-span-2 md:row-span-2", shape: "rounded", sizes: "(min-width: 768px) 30vw, 44vw" },
  { span: "col-span-1 row-span-2 md:col-span-2 md:row-span-2", shape: "arch", sizes: "(min-width: 768px) 30vw, 44vw" },
  { span: "col-span-2 row-span-1 md:col-span-2 md:row-span-2", shape: "rounded", sizes: "(min-width: 768px) 30vw, 90vw" },
];

const shapeClass: Record<FrameShape, string> = {
  arch: "rounded-arch",
  rounded: "rounded-card",
  rect: "rounded-none",
  circle: "rounded-full",
};

export function PortfolioGallery({
  items,
  layout = "mosaic",
  className = "",
}: {
  items: PortfolioPhoto[];
  layout?: "mosaic" | "columns-3" | "columns-4";
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);
  const prev = useCallback(() => {
    setActiveIndex((cur) => (cur === null ? null : (cur - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((cur) => (cur === null ? null : (cur + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, prev, next]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const gridClass =
    layout === "mosaic"
      ? "grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-6 md:auto-rows-[11rem] lg:auto-rows-[13.5rem] lg:gap-5"
      : layout === "columns-3"
        ? "grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3"
        : "grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4";

  return (
    <>
      <ul className={`${gridClass} ${className}`}>
        {items.map((item, i) => {
          const p = mosaicPattern[i % mosaicPattern.length]!;
          const liSpan =
            layout === "mosaic"
              ? p.span
              : layout === "columns-3" && i === 2
                ? "col-span-2 md:col-span-1"
                : "";
          const frameShape: FrameShape =
            layout === "mosaic"
              ? p.shape
              : layout === "columns-3"
                ? "arch"
                : i % 3 === 0
                  ? "arch"
                  : "rounded";
          const aspectClass =
            layout === "mosaic"
              ? "h-full w-full"
              : layout === "columns-3"
                ? i === 2
                  ? "aspect-[4/3] md:aspect-[3/5] w-full"
                  : "aspect-[3/5] w-full"
                : "aspect-[3/4] w-full";
          const sizes =
            layout === "mosaic"
              ? p.sizes
              : layout === "columns-3"
                ? "(min-width: 768px) 24vw, 50vw"
                : "(min-width: 1024px) 23vw, 48vw";

          return (
            <li key={`${item.caption}-${i}`} className={liSpan}>
              <Reveal variant={frameShape === "arch" ? "arch-reveal" : "mask-image"} delay={(i % 4) * 70} className="h-full w-full">
                <button
                  type="button"
                  data-cursor="view"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setActiveIndex(i);
                  }}
                  aria-label={`View photograph: ${item.caption}`}
                  className={`group/photo relative block isolate overflow-hidden bg-pearl text-left shadow-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-burgundy ${shapeClass[frameShape]} ${aspectClass}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={68}
                    sizes={sizes}
                    className={`object-cover ${item.objectPosition ?? "object-center"} transition-transform duration-(--duration-slow) ease-elegant group-hover/photo:scale-[1.06]`}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-burgundy-ink/70 via-burgundy-ink/10 to-transparent opacity-45 transition-opacity duration-300 group-hover/photo:opacity-85"
                  />
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-2.5 border border-ivory/40 transition-colors duration-300 group-hover/photo:border-gold-light/75 sm:inset-3 ${shapeClass[frameShape]}`}
                  />
                  <span className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-ivory opacity-0 translate-y-2 transition-all duration-300 ease-elegant group-hover/photo:translate-y-0 group-hover/photo:opacity-100 group-focus-visible/photo:translate-y-0 group-focus-visible/photo:opacity-100">
                    <span>
                      <span className="block text-[0.65rem] font-semibold tracking-[0.18em] text-gold-light uppercase">
                        {item.chapter}
                      </span>
                      <span className="block font-serif text-lg leading-snug">{item.caption}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-ivory/40 px-2.5 py-1 text-[0.6875rem] font-medium">
                      View
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          );
        })}
      </ul>

      {/* Native <dialog> Editorial Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Wedding photography lightbox"
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="sj-lightbox m-auto max-h-[92dvh] w-[min(94vw,64rem)] overflow-visible border-0 bg-transparent p-0 text-ivory"
      >
        {activeItem && activeIndex !== null ? (
          <div className="relative flex flex-col overflow-hidden rounded-card border border-gold-light/25 bg-burgundy-ink shadow-lift">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-gold-light uppercase">
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <span aria-hidden className="opacity-40">
                  ·
                </span>
                <span className="text-ivory/80">{activeItem.chapter}</span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="tap-target -mr-2 inline-flex items-center justify-center rounded-full text-ivory/80 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <CloseIcon size={22} />
              </button>
            </div>

            {/* Photograph stage (supports mobile touch swipe Left/Right) */}
            <div
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                const delta = endX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 45) {
                  if (delta < 0) next();
                  else prev();
                }
              }}
              className="relative h-[min(68dvh,38rem)] w-full bg-black/35"
            >
              <div key={activeIndex} className="hero-enter absolute inset-4 sm:inset-6">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  priority
                  quality={75}
                  sizes="(min-width: 1024px) 960px, 94vw"
                  className="object-contain"
                />
              </div>

              {/* Prev / Next controls */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photograph"
                className="tap-target absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full border border-ivory/25 bg-burgundy-ink/75 text-ivory backdrop-blur-xs transition-colors hover:border-gold-light hover:bg-burgundy sm:left-5"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photograph"
                className="tap-target absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full border border-ivory/25 bg-burgundy-ink/75 text-ivory backdrop-blur-xs transition-colors hover:border-gold-light hover:bg-burgundy sm:right-5"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* Caption footer */}
            <div className="flex flex-col justify-between gap-2 border-t border-ivory/10 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="font-serif text-xl text-ivory">{activeItem.caption}</p>
                <p className="mt-0.5 text-xs text-ivory/65">{activeItem.alt}</p>
              </div>
              <p className="text-[0.7rem] tracking-[0.14em] text-ivory/50 uppercase">
                Use ← / → keys or Esc
              </p>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
