"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getService } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { serviceDetails } from "@/lib/content";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { serviceEmblems } from "@/components/ui/serviceEmblems";
import { ButtonArrow } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { ParallaxLayer, Reveal, TiltCard } from "@/components/motion/MotionPrimitives";

/**
 * Immersive 3-Chapter Scroll-Driven Wedding Storytelling (Homepage):
 * • Chapter I   — The Beginning (Matrimonial Matchmaking): layered depth & masked reveal.
 * • Chapter II  — The Vision (Wedding Planning & Management): desktop pinned/sticky
 *                 editorial image sequence that transitions smoothly as you scroll through
 *                 3 narrative beats (zero scroll-hijacking, natural vertical flow on mobile).
 * • Chapter III — The Celebration (Wedding Vendor Discovery): desktop scroll-driven
 *                 horizontal editorial filmstrip (responsive grid on mobile, zero overflow).
 */

const visionBeats = [
  {
    num: "01",
    title: "Concept, Budget & Rituals",
    text: "Every Indian wedding has its own rhythm. We begin by understanding your family's traditions, ceremonies, guest count and budget — shaping a clear plan before a single booking is made.",
    src: editorialMedia.mandap,
    alt: "Ornate Indian wedding mandap draped in ivory and marigold garlands at twilight",
    caption: "Sacred Ceremony & Mandap Planning",
  },
  {
    num: "02",
    title: "Décor, Atmosphere & Details",
    text: "From marigold-draped entrances and sunlit Haldi mornings to brass-lit Sangeet evenings, each celebration is styled with warmth and visual cohesion.",
    src: editorialMedia.decor,
    alt: "Luxury Indian wedding floral entrance with marigold, roses and champagne drapes",
    caption: "Cohesive Floral & Lighting Direction",
  },
  {
    num: "03",
    title: "On-the-Day Calm & Coordination",
    text: "When the wedding days arrive, timelines, vendors and guest hospitality are managed quietly behind the scenes — so your family can simply be present for every blessing.",
    src: editorialMedia.venue,
    alt: "Grand heritage palace wedding venue illuminated with warm lights at dusk",
    caption: "Seamless Ceremony Management",
  },
] as const;

const celebrationFilmstrip = [
  { src: editorialMedia.decor, alt: "Marigold and rose floral entrance décor", label: "Decorators", objectPosition: "object-center" },
  { src: editorialMedia.venue, alt: "Illuminated heritage wedding venue courtyard", label: "Wedding Venues", objectPosition: "object-center" },
  { src: editorialMedia.varmala, alt: "Couple exchanging garlands in golden light", label: "Photographers", objectPosition: "object-top" },
  { src: editorialMedia.bridal, alt: "Bridal portrait in burgundy lehenga and kundan jewellery", label: "Makeup Artists", objectPosition: "object-top" },
  { src: editorialMedia.mehendi, alt: "Intricate bridal mehendi with heirloom bangles", label: "Mehendi Artists", objectPosition: "object-center" },
  { src: editorialMedia.diyas, alt: "Glowing brass diyas at an evening sangeet", label: "Entertainment & Lighting", objectPosition: "object-center" },
] as const;

export function CinematicChapters() {
  const matchmaking = getService("matrimonial-matchmaking");
  const planning = getService("wedding-planning");
  const vendors = getService("vendor-discovery");

  const mmDetail = serviceDetails["matrimonial-matchmaking"];
  const vdDetail = serviceDetails["vendor-discovery"];

  const RingsEmblem = serviceEmblems["matrimonial-matchmaking"];
  const MandapEmblem = serviceEmblems["wedding-planning"];
  const MarigoldEmblem = serviceEmblems["vendor-discovery"];

  // Chapter II pinned beat state
  const [activeBeat, setActiveBeat] = useState(0);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = beatRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.beatIndex ?? 0);
            setActiveBeat(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.05 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Chapter III scroll-linked horizontal filmstrip (desktop only, rAF-throttled)
  const filmWrapRef = useRef<HTMLDivElement>(null);
  const filmTrackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const wrap = filmWrapRef.current;
    const track = filmTrackRef.current;
    if (!wrap || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const maxShift = Math.max(0, track.scrollWidth - wrap.clientWidth);
      const shift = -progress * Math.min(maxShift, 320);
      track.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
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
      track.style.transform = "";
    };
  }, []);

  return (
    <div className="space-y-28 lg:space-y-36">
      {/* ================================================================
          CHAPTER I — THE BEGINNING (Matrimonial Matchmaking)
          ================================================================ */}
      <article className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <ParallaxLayer speed={0.05} maxOffset={24}>
            <Reveal variant="mask-image">
              <TiltCard maxTilt={3.5}>
                <PhotoFrame
                  src={mmDetail.imageSrc}
                  alt={mmDetail.imageAlt}
                  label={mmDetail.imageLabel}
                  motif="varmala"
                  tone="blush"
                  shape="arch"
                  objectPosition="object-top"
                  className="aspect-[4/5] w-full shadow-lift"
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 420px, 88vw"
                />
              </TiltCard>
            </Reveal>
          </ParallaxLayer>

          {/* Secondary layered family celebration accent */}
          <ParallaxLayer
            speed={-0.07}
            maxOffset={22}
            className="hidden sm:block sm:absolute sm:-right-6 sm:-bottom-8 sm:w-[44%]"
          >
            <Reveal variant="scale-in" delay={160}>
              <PhotoFrame
                src={editorialMedia.celebration}
                alt="Two Indian families celebrating together with rose petals"
                motif="diya"
                tone="champagne"
                shape="rounded"
                objectPosition="object-top"
                inset={false}
                className="aspect-[4/5] w-full border-[5px] border-pearl shadow-lift"
                sizes="14rem"
              />
            </Reveal>
          </ParallaxLayer>

          <span
            aria-hidden
            className="absolute -top-5 -left-3 inline-flex size-16 items-center justify-center rounded-full border border-gold/60 bg-ivory text-burgundy shadow-soft lg:-left-5"
          >
            <RingsEmblem size={28} />
          </span>
        </div>

        <Reveal variant="slide-right" delay={100} className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-4xl leading-none text-gold italic sm:text-5xl">
              Chapter I
            </span>
            <span className="h-px flex-1 bg-champagne-deep/75" aria-hidden />
            <span className="eyebrow">The Beginning</span>
          </div>
          <h3 className="mt-6 text-h2">{matchmaking.name}</h3>
          <p className="mt-3 font-serif text-h4 text-burgundy italic">{mmDetail.headline}</p>
          <p className="mt-5 max-w-prose text-ink-muted">{mmDetail.description}</p>
          <ul className="mt-6 space-y-3">
            {mmDetail.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[0.9375rem] text-ink">
                <CheckIcon size={18} className="mt-1 shrink-0 text-gold-deep" />
                {h}
              </li>
            ))}
          </ul>
          <Link
            href={matchmaking.href}
            className="group/btn mt-8 inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[0.03em] text-burgundy underline decoration-gold/60 underline-offset-[6px] transition-colors hover:decoration-burgundy"
          >
            Explore {matchmaking.name}
            <ButtonArrow />
          </Link>
        </Reveal>
      </article>

      {/* ================================================================
          CHAPTER II — THE VISION (Wedding Planning & Management)
          Pinned Editorial Image Sequence on Desktop
          ================================================================ */}
      <article className="border-t border-champagne-deep/50 pt-20 lg:pt-28">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-4xl leading-none text-gold italic sm:text-5xl">
              Chapter II
            </span>
            <span className="h-px flex-1 bg-champagne-deep/75" aria-hidden />
            <span className="eyebrow">The Vision</span>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h3 className="text-h2">{planning.name}</h3>
              <p className="mt-3 font-serif text-h4 text-burgundy italic">
                Every ritual planned, every detail held
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href={planning.href}
                className="group/btn inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[0.03em] text-burgundy underline decoration-gold/60 underline-offset-[6px] transition-colors hover:decoration-burgundy"
              >
                Explore {planning.name}
                <ButtonArrow />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Scrolling Narrative Beats */}
          <div className="space-y-8 lg:col-span-6 lg:space-y-24 lg:py-8">
            {visionBeats.map((beat, idx) => {
              const isActive = activeBeat === idx;
              return (
                <div
                  key={beat.num}
                  data-beat-index={idx}
                  ref={(el) => {
                    beatRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveBeat(idx)}
                  className={`cursor-pointer rounded-card border p-6 transition-all duration-500 ease-elegant sm:p-8 ${
                    isActive
                      ? "border-burgundy/40 bg-ivory shadow-lift"
                      : "border-champagne-deep/55 bg-ivory/50 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-gold italic">{beat.num}</span>
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-rose-soft text-burgundy">
                      <MandapEmblem size={20} />
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-h3 text-ink">{beat.title}</h4>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {beat.text}
                  </p>
                  {/* Mobile-only inline photo so mobile users see every beat naturally */}
                  <div className="mt-5 lg:hidden">
                    <PhotoFrame
                      src={beat.src}
                      alt={beat.alt}
                      shape="rounded"
                      className="aspect-[4/3] w-full"
                      sizes="90vw"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Pinned/Sticky Editorial Image Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-arch bg-burgundy-ink shadow-lift">
              {visionBeats.map((beat, idx) => {
                const isActive = activeBeat === idx;
                return (
                  <div
                    key={beat.num}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-elegant ${
                      isActive ? "z-10 scale-100 opacity-100" : "z-0 scale-[1.06] opacity-0"
                    }`}
                  >
                    <Image
                      src={beat.src}
                      alt={beat.alt}
                      fill
                      quality={75}
                      sizes="42vw"
                      className="object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-burgundy-ink/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-8 bottom-8 text-ivory">
                      <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
                        Stage {beat.num} of 03
                      </p>
                      <p className="mt-1.5 font-serif text-2xl">{beat.caption}</p>
                    </div>
                  </div>
                );
              })}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-3 z-20 rounded-arch border border-ivory/35"
              />
            </div>

            {/* Subtle beat pills */}
            <div className="mt-5 flex justify-center gap-2.5" aria-hidden="true">
              {visionBeats.map((b, idx) => (
                <button
                  key={b.num}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  aria-label={`Show stage ${b.num}: ${b.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeBeat === idx ? "w-10 bg-burgundy" : "w-4 bg-champagne-deep hover:bg-gold"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* ================================================================
          CHAPTER III — THE CELEBRATION (Wedding Vendor Discovery)
          Scroll-Driven Horizontal Editorial Filmstrip on Desktop
          ================================================================ */}
      <article className="border-t border-champagne-deep/50 pt-20 lg:pt-28">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-4xl leading-none text-gold italic sm:text-5xl">
              Chapter III
            </span>
            <span className="h-px flex-1 bg-champagne-deep/75" aria-hidden />
            <span className="eyebrow">The Celebration</span>
          </div>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ivory text-burgundy">
                  <MarigoldEmblem size={24} />
                </span>
                <h3 className="text-h2">{vendors.name}</h3>
              </div>
              <p className="mt-4 max-w-prose text-ink-muted">{vdDetail.description}</p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href={vendors.href}
                className="group/btn inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[0.03em] text-burgundy underline decoration-gold/60 underline-offset-[6px] transition-colors hover:decoration-burgundy"
              >
                Explore {vendors.name}
                <ButtonArrow />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Horizontal scroll-linked filmstrip on desktop; clean 2-col grid on mobile */}
        <div ref={filmWrapRef} className="mt-12 overflow-hidden">
          <ul
            ref={filmTrackRef}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:flex lg:w-max lg:gap-6 lg:will-change-transform"
          >
            {celebrationFilmstrip.map((item, idx) => (
              <li key={item.label} className="lg:w-[19rem] lg:shrink-0">
                <Reveal variant="mask-image" delay={(idx % 3) * 70}>
                  <div className="group/photo relative aspect-[3/4] w-full overflow-hidden rounded-card bg-ivory shadow-soft">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={68}
                      sizes="(min-width: 1024px) 304px, 46vw"
                      className={`object-cover ${item.objectPosition} transition-transform duration-(--duration-slow) ease-elegant group-hover/photo:scale-[1.06]`}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-burgundy-ink/75 via-transparent to-transparent"
                    />
                    <span className="absolute inset-x-4 bottom-4 font-serif text-xl text-ivory">
                      {item.label}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
