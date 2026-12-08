import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { MotifArt } from "@/components/ui/MotifArt";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { GoldenAtmosphere } from "@/components/motion/GoldenAtmosphere";
import { GoldenSpotlight, Magnetic, Reveal } from "@/components/motion/MotionPrimitives";

/** Closing call-to-action band — deep burgundy with a faint mandap motif. */
export function FinalCta({
  title = (
    <>
      Begin your wedding journey with <span className="text-gold-light italic">Shaadi Junction</span>
    </>
  ),
  text = "Whether you are looking for a life partner, planning the celebration or searching for the right vendors, one conversation is all it takes to begin.",
  primary = { href: "/contact#enquiry", label: "Start Your Enquiry" },
  secondary = { href: "/services", label: "Explore Our Services" },
  id = "final-cta",
}: {
  title?: ReactNode;
  text?: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string } | null;
  id?: string;
}) {
  return (
    <GoldenSpotlight className="bg-burgundy-deep">
      <section aria-labelledby={id} className="relative isolate overflow-hidden py-section text-ivory">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:radial-gradient(70%_60%_at_50%_0%,rgb(196_148_140/0.25),transparent_70%),radial-gradient(circle_at_1px_1px,rgb(212_185_138/0.1)_1px,transparent_1.2px)] [background-size:100%_100%,20px_20px]"
        />
        <GoldenAtmosphere rays={false} className="-z-10 opacity-70" />
        <MotifArt
          motif="mandap"
          className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 w-[34rem] max-w-[120%] -translate-x-1/2 text-gold-light/15"
        />
        <Reveal className="container-content text-center">
          <OrnamentDivider tone="light" />
          <h2 id={id} className="mx-auto mt-8 max-w-3xl text-h2 text-ivory">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-ivory/80">{text}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Magnetic>
              <ButtonLink href={primary.href} variant="light" size="lg" arrow className="w-full sm:w-auto">
                {primary.label}
              </ButtonLink>
            </Magnetic>
            {secondary ? (
              <Magnetic strength={0.12}>
                <ButtonLink href={secondary.href} variant="outline-light" size="lg" className="w-full sm:w-auto">
                  {secondary.label}
                </ButtonLink>
              </Magnetic>
            ) : null}
          </div>
        </Reveal>
      </section>
    </GoldenSpotlight>
  );
}
