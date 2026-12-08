import Image from "next/image";
import { site } from "@/lib/site";
import { editorialMedia } from "@/lib/media";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CornerFlourish } from "@/components/ui/Ornament";
import { ContactQuickLinks } from "./ContactQuickLinks";
import { GoldenAtmosphere } from "@/components/motion/GoldenAtmosphere";
import {
  HeroBrandReveal,
  Magnetic,
  ParallaxLayer,
  TiltCard,
} from "@/components/motion/MotionPrimitives";

/**
 * Full-Bleed Cinematic Luxury Indian Wedding Film Hero:
 * • Skippable split two-panel silk curtain opening (`HeroBrandReveal`).
 * • Full-bleed twilight mandap photograph with slow Ken Burns cinematic drift.
 * • Volumetric golden light rays & floating diya embers (`GoldenAtmosphere`).
 * • Line-masked editorial serif typography with animated golden shimmer.
 * • Layered 3D-tilting bridal portrait arch & floating diya medallion with parallax.
 * • Seamless gradient handoff into the ivory editorial chapter below.
 */
export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[calc(100dvh-4.5rem)] flex-col justify-between overflow-hidden bg-burgundy-ink text-ivory lg:min-h-[calc(100dvh-5rem)]">
      <HeroBrandReveal />

      {/* Full-bleed Ken Burns cinematic wedding backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={editorialMedia.mandap}
          alt=""
          fill
          priority
          quality={75}
          sizes="100vw"
          className="sj-ken-burns object-cover object-center opacity-55"
        />
        {/* Deep burgundy-obsidian editorial vignette for WCAG AAA text legibility */}
        <div className="absolute inset-0 bg-linear-to-r from-burgundy-ink/92 via-burgundy-ink/72 to-burgundy-ink/55" />
        <div className="absolute inset-0 bg-linear-to-t from-burgundy-ink via-transparent to-burgundy-ink/45" />
      </div>

      {/* Volumetric golden rays & floating diya-light embers */}
      <GoldenAtmosphere className="-z-10" />

      {/* Main cinematic composition */}
      <div className="container-content my-auto grid items-center gap-12 pt-10 pb-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:py-14">
        <div className="lg:col-span-7">
          <p className="eyebrow hero-enter text-gold-light!">
            Matchmaking · Wedding Planning · Vendor Discovery
          </p>

          <h1 className="mt-5 text-h1 text-ivory!">
            <span className="hero-line">
              <span style={{ animationDelay: "320ms" }}>From the first match</span>
            </span>{" "}
            <span className="hero-line">
              <span style={{ animationDelay: "440ms" }}>to the final phera,</span>
            </span>{" "}
            <span className="hero-line">
              <span
                style={{ animationDelay: "560ms" }}
                className="text-gold-shimmer italic"
              >
                one Indian wedding platform
              </span>
            </span>
          </h1>

          <p className="hero-enter-2 mt-6 max-w-[36rem] text-lead text-ivory/82">
            {site.name} is an Indian wedding platform that brings matrimonial matchmaking, wedding
            planning and wedding vendor discovery together — so you and your family can begin every
            chapter of your wedding journey in one place.
          </p>

          <div className="hero-enter-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <ButtonLink href="/services" variant="light" size="lg" arrow className="w-full sm:w-auto">
                Explore Our Services
              </ButtonLink>
            </Magnetic>
            <Magnetic strength={0.12}>
              <ButtonLink
                href="/contact"
                variant="outline-light"
                size="lg"
                className="w-full sm:w-auto"
              >
                Get In Touch
              </ButtonLink>
            </Magnetic>
          </div>

          <div className="hero-enter-4 mt-10 flex flex-col gap-3 border-t border-gold-light/25 pt-6 sm:flex-row sm:items-center sm:gap-5">
            <p className="text-sm font-semibold text-ivory/90">Talk to us directly</p>
            <ContactQuickLinks tone="dark" />
          </div>
        </div>

        {/* Layered 3D-tilting editorial wedding frames */}
        <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:col-span-5 lg:max-w-none">
          <ParallaxLayer speed={-0.06} maxOffset={26}>
            <TiltCard maxTilt={4}>
              <div className="relative ml-auto w-[80%] lg:w-[82%]">
                <PhotoFrame
                  src={editorialMedia.bridal}
                  alt="Editorial portrait of an Indian bride in deep burgundy silk lehenga and traditional kundan jewellery"
                  motif="bridal"
                  tone="dusk"
                  shape="arch"
                  priority
                  objectPosition="object-top"
                  className="hero-veil aspect-[3/4] w-full ring-1 ring-gold-light/40 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.75)]"
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 320px, 72vw"
                />
                <CornerFlourish className="hero-enter-3 absolute -top-4 -right-4 size-12 rotate-90 text-gold-light sm:size-14" />
              </div>
            </TiltCard>
          </ParallaxLayer>

          {/* Layered varmala vignette */}
          <ParallaxLayer
            speed={0.08}
            maxOffset={28}
            className="hero-enter-3 absolute bottom-[14%] left-0 w-[40%] lg:w-[38%]"
          >
            <PhotoFrame
              src={editorialMedia.varmala}
              alt="Joyful Indian bride and groom exchanging rose and jasmine garlands"
              motif="varmala"
              tone="blush"
              shape="rounded"
              objectPosition="object-top"
              inset={false}
              className="aspect-[4/5] w-full border-[4px] border-ivory/90 shadow-[0_24px_60px_-16px_rgb(0_0_0/0.75)]"
              sizes="(min-width: 1024px) 15vw, 34vw"
            />
          </ParallaxLayer>

          {/* Floating brass diyas medallion */}
          <ParallaxLayer
            speed={0.11}
            maxOffset={30}
            className="hero-enter-4 absolute -top-4 left-[4%] w-[28%] lg:w-[26%]"
          >
            <PhotoFrame
              src={editorialMedia.diyas}
              alt="Glowing brass diyas and floating rose petals at an evening wedding celebration"
              motif="diya"
              tone="night"
              shape="circle"
              inset={false}
              className="aspect-square w-full border-[3px] border-gold-light/70 shadow-lift"
              sizes="(min-width: 1024px) 11vw, 24vw"
            />
          </ParallaxLayer>

          {/* Provisional tagline card */}
          <div className="hero-enter-4 absolute right-0 -bottom-5 hidden max-w-[15.5rem] rounded-card border border-gold-light/35 bg-burgundy-ink/90 p-5 shadow-lift backdrop-blur-sm sm:block lg:-right-2">
            <p className="font-serif text-xl leading-snug text-ivory italic">{site.tagline}</p>
            <p className="mt-2 text-[0.6875rem] font-semibold tracking-[0.2em] text-gold-light uppercase">
              {site.name}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="hero-enter-4 relative z-10 flex justify-center pb-6">
        <a
          href="#intro"
          className="group inline-flex min-h-11 flex-col items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.24em] text-gold-light/85 uppercase transition-colors hover:text-ivory"
        >
          <span>Scroll to begin</span>
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-gold-light/55 p-1">
            <span className="scroll-cue-dot size-1.5 rounded-full bg-gold-light" />
          </span>
        </a>
      </div>
    </section>
  );
}
