import type { CSSProperties } from "react";

/**
 * Pure-CSS atmospheric golden diya embers & volumetric light rays.
 * • Deterministic coordinates (100% SSR-safe, zero hydration mismatch).
 * • GPU-composited (`transform`, `opacity` only), zero canvas/WebGL overhead.
 * • Automatically static/suppressed under `prefers-reduced-motion: reduce`.
 */

const embers = [
  { left: "8%", bottom: "12%", size: 4, dur: "10s", delay: "0s", drift: "18px", opacity: 0.7 },
  { left: "16%", bottom: "26%", size: 6, dur: "13s", delay: "-3s", drift: "-14px", opacity: 0.5 },
  { left: "24%", bottom: "8%", size: 3, dur: "9s", delay: "-5s", drift: "22px", opacity: 0.8 },
  { left: "35%", bottom: "18%", size: 5, dur: "12s", delay: "-1.5s", drift: "-20px", opacity: 0.55 },
  { left: "48%", bottom: "10%", size: 4, dur: "11s", delay: "-7s", drift: "16px", opacity: 0.65 },
  { left: "58%", bottom: "22%", size: 7, dur: "14s", delay: "-4s", drift: "-18px", opacity: 0.45 },
  { left: "67%", bottom: "14%", size: 3.5, dur: "9.5s", delay: "-2s", drift: "24px", opacity: 0.75 },
  { left: "76%", bottom: "28%", size: 5, dur: "12.5s", delay: "-6s", drift: "-16px", opacity: 0.6 },
  { left: "84%", bottom: "10%", size: 4, dur: "10.5s", delay: "-8s", drift: "15px", opacity: 0.7 },
  { left: "91%", bottom: "20%", size: 6, dur: "13.5s", delay: "-2.5s", drift: "-22px", opacity: 0.5 },
] as const;

export function GoldenAtmosphere({
  rays = true,
  className = "",
}: {
  rays?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden ${className}`.trim()}
    >
      {/* Volumetric warm golden sun/diya rays */}
      {rays ? (
        <>
          <div
            className="sj-light-ray absolute -top-1/3 left-[18%] h-[150%] w-[28%] bg-linear-to-b from-gold-light/30 via-champagne/10 to-transparent blur-3xl"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="sj-light-ray absolute -top-1/3 right-[12%] h-[145%] w-[24%] bg-linear-to-b from-gold-light/25 via-rose/10 to-transparent blur-3xl"
            style={{ animationDelay: "-5.5s" }}
          />
        </>
      ) : null}

      {/* Floating warm golden embers / bokeh motes */}
      {embers.map((e, i) => (
        <span
          key={i}
          className="sj-ember absolute rounded-full bg-gold-light shadow-[0_0_12px_2px_rgb(246_229_197/0.75)]"
          style={
            {
              left: e.left,
              bottom: e.bottom,
              width: `${e.size}px`,
              height: `${e.size}px`,
              "--ember-dur": e.dur,
              "--ember-delay": e.delay,
              "--ember-drift": e.drift,
              "--ember-opacity": e.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
