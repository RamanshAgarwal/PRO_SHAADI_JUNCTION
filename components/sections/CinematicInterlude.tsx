"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { editorialMedia } from "@/lib/media";
import { ButtonLink } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { GoldenAtmosphere } from "@/components/motion/GoldenAtmosphere";
import { Magnetic, Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Full-screen scroll-scrubbed cinematic wedding interlude.
 *
 * On desktop (`>= 1024px`, `prefers-reduced-motion: no-preference`), the
 * heritage palace scene starts framed inside an arched mandap aperture and
 * smoothly expands into a widescreen cinema frame as the visitor scrolls into
 * view — GPU-composited `clip-path` + `transform: scale` at 60fps via rAF.
 */
export function CinematicInterlude() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!section || !frame || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -100 || rect.top > vh + 100) return;

      // Progress 0 (entering bottom) -> 1 (centered in viewport)
      const raw = (vh - rect.top) / (vh * 0.85);
      const t = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - t, 3); // smooth cubic out

      const insetX = (1 - eased) * 11; // 11% -> 0%
      const insetY = (1 - eased) * 7;  // 7% -> 0%
      const topRadius = Math.round((1 - eased) * 260); // 260px arch -> 0px widescreen
      const botRadius = Math.round((1 - eased) * 18);
      const scale = 1.12 - eased * 0.1; // 1.12 -> 1.02

      frame.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${topRadius}px ${topRadius}px ${botRadius}px ${botRadius}px)`;
      img.style.transform = `scale(${scale.toFixed(4)})`;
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
      frame.style.clipPath = "";
      img.style.transform = "";
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cinema-interlude-heading"
      className="relative bg-ivory py-6 lg:py-10"
    >
      <div
        ref={frameRef}
        className="relative isolate flex min-h-[72vh] w-full items-center justify-center overflow-hidden bg-burgundy-ink text-ivory lg:min-h-[82vh]"
      >
        <div ref={imgRef} className="absolute inset-0 -z-20 will-change-transform">
          <Image
            src={editorialMedia.venue}
            alt="Grand Indian heritage palace courtyard illuminated with golden lights at dusk"
            fill
            loading="eager"
            quality={75}
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-linear-to-t from-burgundy-ink/82 via-burgundy-ink/28 to-burgundy-ink/55" />
        </div>

        <GoldenAtmosphere rays={false} className="-z-10 opacity-85" />

        <Reveal className="container-content relative z-10 py-20 text-center">
          <p className="eyebrow text-gold-light!">The Shaadi Junction film</p>
          <h2
            id="cinema-interlude-heading"
            className="mx-auto mt-5 max-w-4xl font-serif text-h1 leading-tight text-ivory!"
          >
            Every ritual holds a lifetime of{" "}
            <span className="text-gold-shimmer italic">grace, colour and devotion</span>
          </h2>
          <OrnamentDivider tone="light" className="mt-8" />
          <p className="mx-auto mt-7 max-w-2xl text-lead text-ivory/82">
            From quiet family introductions to lantern-lit pheras, we craft a calm, deeply personal
            journey so you can feel every moment as it unfolds.
          </p>
          <div className="mt-10 flex justify-center">
            <Magnetic>
              <ButtonLink href="/portfolio" variant="light" size="lg" arrow>
                Enter the Editorial Portfolio
              </ButtonLink>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
