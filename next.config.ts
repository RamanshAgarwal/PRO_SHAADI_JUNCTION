import type { NextConfig } from "next";

/**
 * Vercel-compatible server deployment (NOT `output: "export"`), because the
 * enquiry API route requires a Node.js runtime.
 *
 * Security headers applied to every route:
 * • Content-Security-Policy (separate dev/prod policies: `'unsafe-eval'` is
 *   allowed ONLY when `NODE_ENV === "development"` for React 19 dev debugging;
 *   NEVER included in production)
 * • Strict-Transport-Security (HSTS)
 * • X-Frame-Options: DENY
 * • X-Content-Type-Options: nosniff
 * • Referrer-Policy: strict-origin-when-cross-origin
 * • Permissions-Policy
 */

const isDev = process.env.NODE_ENV === "development";
const isVercel = Boolean(process.env.VERCEL);

const devCspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' ws: wss:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
];

const prodCspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isVercel ? " https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isVercel ? " https://vitals.vercel-insights.com https://va.vercel-scripts.com" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isVercel ? ["upgrade-insecure-requests"] : []),
];

const cspHeaderValue = (isDev ? devCspDirectives : prodCspDirectives).join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspHeaderValue,
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [68, 75],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
