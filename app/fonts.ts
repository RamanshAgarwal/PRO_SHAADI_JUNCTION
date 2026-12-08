import localFont from "next/font/local";

/**
 * Brand typefaces (both SIL Open Font License 1.1 — see app/fonts/OFL-*.txt).
 * Self-hosted variable WOFF2 files: no runtime request to Google, deterministic
 * builds, and the same files are embedded in the print SVGs under brand/print/.
 *
 * Family 1 — Cormorant Garamond: editorial serif for display & headings.
 * Family 2 — Manrope: modern humanist sans for body, UI and forms.
 */
export const serif = localFont({
  src: [
    { path: "./fonts/CormorantGaramond-Variable.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/CormorantGaramond-Italic-Variable.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const sans = localFont({
  src: [{ path: "./fonts/Manrope-Variable.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
