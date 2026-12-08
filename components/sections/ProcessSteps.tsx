import { Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Numbered process — vertical timeline on mobile, horizontal on desktop,
 * joined by a fine gold rule.
 */
export interface Step {
  title: string;
  text: string;
}

export function ProcessSteps({
  steps,
  tone = "light",
  headingLevel = "h3",
}: {
  steps: Step[];
  tone?: "light" | "dark";
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  const dark = tone === "dark";
  const cols = steps.length === 5 ? "lg:grid-cols-5" : steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ol className={`relative grid gap-10 lg:gap-8 ${cols}`}>
      <span
        aria-hidden
        className={`absolute top-6 bottom-6 left-6 w-px lg:top-6 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-px lg:w-auto ${dark ? "bg-gold-light/40" : "bg-gold/45"}`}
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative">
          <Reveal
            delay={i * 90}
            className="flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
          >
            <span
              className={`relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border font-serif text-xl transition-transform duration-(--duration-base) ease-elegant hover:scale-105 ${
                dark ? "border-gold-light/60 bg-burgundy-deep text-gold-light" : "border-gold/60 bg-ivory text-burgundy"
              }`}
            >
              {i + 1}
            </span>
            <div className="lg:mt-6">
              <Heading className={`font-serif text-h4 ${dark ? "text-ivory" : ""}`}>{step.title}</Heading>
              <p className={`mt-2 text-[0.9375rem] leading-relaxed ${dark ? "text-ivory/75" : "text-ink-muted"}`}>
                {step.text}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
