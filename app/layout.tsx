import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { serif, sans } from "./fonts";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FloatingControls } from "@/components/ui/FloatingControls";
import { EditorialCursor } from "@/components/motion/EditorialCursor";
import { RouteTransition } from "@/components/motion/RouteTransition";
import "./globals.css";

/*
 * Root layout (Server Component).
 * Full SEO metadata is completed in Phase 6; Vercel Analytics (rendered only
 * when process.env.VERCEL is set) is added in Phase 5.
 */

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL?.trim() || site.fallbackUrl),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#6e1f30",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={site.language}
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable}`}
    >
      <body className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-burgundy px-5 py-3 text-sm font-semibold text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-11 focus:items-center"
        >
          Skip to content
        </a>
        <Header />
        <RouteTransition />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <FloatingControls />
        <EditorialCursor />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
