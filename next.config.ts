import type { NextConfig } from "next";

/**
 * Security headers applied to every route.
 * See SECURITY.md for what each header does and the production checklist.
 *
 * Content-Security-Policy notes:
 * - Everything is same-origin: fonts are self-hosted by next/font, images
 *   live in /public, and there are no external scripts, trackers or embeds.
 * - 'unsafe-inline' is required for Next.js' inline bootstrap scripts and
 *   Tailwind's inline styles. If you add third-party scripts later, prefer
 *   nonces/hashes over widening this policy.
 * - If you embed e.g. YouTube/Instagram widgets, you must deliberately add
 *   those origins to frame-src/script-src — do not just remove the CSP.
 */
const isDev = process.env.NODE_ENV === "development";

// Development needs 'unsafe-eval' (React/Turbopack debugging) and a
// websocket connection for Hot Module Replacement — without these the
// strict production CSP blocks HMR and styles/scripts stop updating on
// localhost. Production keeps the strict policy below.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
  },
  // HSTS only in production — sending it from localhost can force
  // https://localhost in the browser and break local development.
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework/version in response headers.
  poweredByHeader: false,
  // Fail the build on type errors instead of shipping them.
  typescript: { ignoreBuildErrors: false },
  images: {
    // Only local images are used; keep remote patterns empty so nobody can
    // use your image optimizer as an open proxy.
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
