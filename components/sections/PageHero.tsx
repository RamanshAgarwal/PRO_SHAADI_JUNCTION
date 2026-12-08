import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { PhotoFrame, type FrameTone } from "@/components/ui/PhotoFrame";
import type { Motif } from "@/components/ui/MotifArt";
import { CornerFlourish } from "@/components/ui/Ornament";

/**
 * Inner-page hero: breadcrumb → eyebrow → the page's single H1 → first
 * paragraph (carries the primary search phrase) → optional actions, beside an
 * arched editorial image composition.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  actions,
  image,
  accent,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  breadcrumbs: Crumb[];
  actions?: ReactNode;
  image: { src?: string; motif: Motif; tone: FrameTone; alt: string; label?: string; objectPosition?: string };
  /** Secondary small image for depth. */
  accent?: { src?: string; motif: Motif; tone: FrameTone; alt: string; label?: string; objectPosition?: string };
}) {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-linear-to-b from-pearl to-transparent"
      />
      <div className="relative container-content grid items-center gap-12 pt-6 pb-section-sm lg:grid-cols-12 lg:gap-10 lg:pt-10">
        <div className="lg:col-span-7">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow hero-enter mt-6 lg:mt-10">{eyebrow}</p>
          <h1 className="hero-enter-1 mt-4 text-h1">{title}</h1>
          <div className="hero-enter-2 mt-6 max-w-[38rem] text-lead text-ink-muted">{intro}</div>
          {actions ? <div className="hero-enter-3 mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
        </div>

        <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:col-span-5 lg:max-w-none">
          <PhotoFrame
            {...image}
            shape="arch"
            priority
            className="hero-veil aspect-[4/5] w-full shadow-lift lg:ml-auto lg:w-[88%]"
            sizes="(min-width: 1024px) 36vw, (min-width: 640px) 340px, 84vw"
          />
          {accent ? (
            <PhotoFrame
              {...accent}
              shape="circle"
              inset={false}
              className="hero-enter-3 absolute -bottom-6 -left-6 aspect-square w-[42%] border-[6px] border-ivory shadow-lift sm:-left-10 lg:-left-2"
              sizes="(min-width: 1024px) 15vw, 36vw"
            />
          ) : null}
          <CornerFlourish className="absolute -top-3 right-0 hidden size-12 rotate-90 text-gold lg:block" />
        </div>
      </div>
    </section>
  );
}
