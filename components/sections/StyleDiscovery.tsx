"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { editorialMedia } from "@/lib/media";
import { getService, type ServiceSlug } from "@/lib/site";
import { buttonClasses, ButtonArrow } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Magnetic, Reveal, TiltCard } from "@/components/motion/MotionPrimitives";

/**
 * "Discover Your Wedding Style" — original interactive editorial discovery
 * section for Shaadi Junction.
 *
 * Purely inspirational & informational: helps visitors clarify their celebration
 * aesthetic and points them to the relevant existing Shaadi Junction services
 * and enquiry form. Does NOT invent packages, pricing, or vendor availability.
 */

interface WeddingStyle {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition?: string;
  mood: string;
  elements: string[];
  recommendedServices: ServiceSlug[];
}

const weddingStyles: readonly WeddingStyle[] = [
  {
    id: "royal",
    name: "Royal Wedding",
    subtitle: "Heritage grandeur & timeless rituals",
    image: editorialMedia.venue,
    alt: "Illuminated Indian heritage palace courtyard prepared for a royal wedding",
    mood: "Palace courtyards, warm lantern-lit arches, rich burgundy and antique gold palettes, and grand traditional ceremonies that honour generations of heritage.",
    elements: [
      "Heritage palace or grand architectural venue",
      "Candlelit pheras, brass diyas and floral mandap drapes",
      "Classical live music and regal hospitality",
    ],
    recommendedServices: ["wedding-planning", "vendor-discovery"],
  },
  {
    id: "destination",
    name: "Destination Wedding",
    subtitle: "Multi-day getaway celebrations",
    image: editorialMedia.mandap,
    alt: "Twilight wedding mandap draped in ivory and marigold garlands",
    mood: "An intimate multi-day gathering where two families unwind together — blending sunlit daytime rituals with warm, atmospheric evening celebrations.",
    elements: [
      "Coordinated travel, guest stays and ceremony schedules",
      "Distinct mood for Haldi, Mehendi, Sangeet and Pheras",
      "Dedicated on-the-day coordination so families stay relaxed",
    ],
    recommendedServices: ["wedding-planning", "vendor-discovery"],
  },
  {
    id: "minimal",
    name: "Minimal Wedding",
    subtitle: "Refined, modern & deeply personal",
    image: editorialMedia.bridal,
    alt: "Editorial bridal portrait in warm natural window light",
    objectPosition: "object-top",
    mood: "Quiet elegance with thoughtful restraint — warm ivory tones, unhurried ceremonies, intimate guest lists, and focus on genuine family moments.",
    elements: [
      "Clean, warm floral styling with ivory, blush and champagne tones",
      "Documentary photography focused on candid family emotion",
      "Personalised planning built around your family's pace",
    ],
    recommendedServices: ["wedding-planning", "matrimonial-matchmaking"],
  },
  {
    id: "garden",
    name: "Garden Wedding",
    subtitle: "Sunlit courtyards & botanical florals",
    image: editorialMedia.decor,
    alt: "Lush Indian wedding floral entrance with marigold, blush roses and champagne drapes",
    mood: "Fresh air, cascading marigold and rose installations, golden-hour varmala moments, and open-sky celebrations surrounded by flowers and light.",
    elements: [
      "Open-air courtyard or garden lawn setting",
      "Abundant fresh florals, torans and soft daylight draping",
      "Golden-hour photography and warm twilight lighting",
    ],
    recommendedServices: ["vendor-discovery", "wedding-planning"],
  },
] as const;

export function StyleDiscovery() {
  const [selectedId, setSelectedId] = useState<string>(weddingStyles[0]!.id);
  const active = weddingStyles.find((s) => s.id === selectedId) ?? weddingStyles[0]!;

  return (
    <div className="mt-12">
      {/* 4 Visual Style Selection Cards */}
      <div
        role="radiogroup"
        aria-label="Choose a wedding style to explore"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
      >
        {weddingStyles.map((style, idx) => {
          const isSelected = style.id === active.id;
          return (
            <Reveal key={style.id} delay={idx * 75}>
              <TiltCard maxTilt={4.5}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  data-cursor="interactive"
                  onClick={() => setSelectedId(style.id)}
                className={`group card-lift relative flex w-full flex-col overflow-hidden rounded-card border text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-burgundy ${
                  isSelected
                    ? "border-burgundy bg-ivory shadow-lift ring-1 ring-burgundy/30"
                    : "border-champagne-deep/70 bg-ivory/75 hover:border-gold hover:bg-ivory hover:shadow-soft"
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-pearl">
                  <Image
                    src={style.image}
                    alt={style.alt}
                    fill
                    quality={68}
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 90vw"
                    className={`object-cover ${style.objectPosition ?? "object-center"} transition-transform duration-(--duration-slow) ease-elegant ${
                      isSelected ? "scale-[1.04]" : "group-hover:scale-[1.05]"
                    }`}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-burgundy-ink/75 via-burgundy-ink/15 to-transparent"
                  />
                  {/* Selected check indicator */}
                  <span
                    aria-hidden
                    className={`absolute top-3.5 right-3.5 inline-flex size-8 items-center justify-center rounded-full border transition-all duration-300 ease-elegant ${
                      isSelected
                        ? "scale-100 border-gold-light bg-burgundy text-ivory shadow-soft"
                        : "scale-90 border-ivory/60 bg-burgundy-ink/35 text-transparent group-hover:border-ivory"
                    }`}
                  >
                    <CheckIcon size={16} />
                  </span>

                  <div className="absolute inset-x-4 bottom-4 text-ivory">
                    <p className="font-serif text-2xl leading-tight font-medium">{style.name}</p>
                    <p className="mt-1 text-xs tracking-[0.02em] text-ivory/85">{style.subtitle}</p>
                  </div>
                </div>
              </button>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      {/* Curated Result Panel with Animated Editorial Preview */}
      <div
        key={active.id}
        aria-live="polite"
        className="hero-enter mt-8 overflow-hidden rounded-card border border-champagne-deep/65 bg-ivory shadow-lift"
      >
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Animated visual preview */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="hero-veil relative aspect-[3/4] w-full overflow-hidden rounded-arch bg-pearl shadow-soft">
              <Image
                src={active.image}
                alt={active.alt}
                fill
                quality={75}
                sizes="22vw"
                className={`object-cover ${active.objectPosition ?? "object-center"}`}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-2.5 rounded-arch border border-ivory/40"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">Selected aesthetic · {active.name}</p>
            <h3 className="mt-3 font-serif text-h3 text-ink">{active.subtitle}</h3>
            <p className="mt-4 max-w-prose text-[0.9375rem] leading-relaxed text-ink-muted">
              {active.mood}
            </p>
            <ul className="mt-6 space-y-2.5">
              {active.elements.map((el) => (
                <li key={el} className="flex gap-3 text-[0.9375rem] text-ink">
                  <CheckIcon size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                  <span>{el}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-champagne-deep/60 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
              Relevant Shaadi Junction services
            </p>
            <ul className="mt-4 space-y-3">
              {active.recommendedServices.map((slug) => {
                const svc = getService(slug);
                return (
                  <li key={slug}>
                    <Link
                      href={svc.href}
                      className="group/svc flex items-center justify-between gap-3 rounded-soft border border-champagne-deep/60 bg-pearl/60 px-4 py-3 transition-colors duration-200 hover:border-burgundy/40 hover:bg-pearl"
                    >
                      <span>
                        <span className="block font-serif text-lg font-medium text-ink group-hover/svc:text-burgundy">
                          {svc.name}
                        </span>
                        <span className="block text-xs text-ink-muted">{svc.label}</span>
                      </span>
                      <ButtonArrow />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <Magnetic>
                <Link href="#enquiry" className={buttonClasses("primary", "md", "w-full sm:w-auto")}>
                  Enquire About a {active.name}
                  <ButtonArrow />
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
