import type { NextConfig } from "next";
import { oldPages } from "./old-pages";
import { SANITY_PROJECT } from "./src/lib/sanity";

const OFFICIAL = "https://www.fourlinesuae.com";
// The address this build is for: NEXT_PUBLIC_SITE_URL if set, otherwise the
// domain Vercel serves the project on. Once the client's domain is connected
// there, the next deploy is the live site by itself.
const given = (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")).replace(/\/$/, "");
const onDomain = /^https:\/\/(www\.)?fourlinesuae\.com$/.test(given);
// A branch preview on Vercel is never the live site.
const live = onDomain && (process.env.VERCEL_ENV ?? "production") === "production";

// Protection for visitors: other sites can't show this one in a frame, and the
// browser doesn't guess file types, pass on full page addresses or offer
// pages the camera, microphone or location.
const PROTECTION = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Read through src/lib/site.ts, the same on the server and in the browser.
  env: { SITE_ADDRESS: onDomain || !given ? OFFICIAL : given, SITE_LIVE: live ? "yes" : "no" },
  // NEXT_DIST lets a second build sit beside a running one.
  distDir: process.env.NEXT_DIST || ".next",
  // Keeps the small "N" badge off the preview.
  devIndicators: false,
  // /admin is a short way to the editing page on Sanity's hosting.
  redirects: async () => [{ source: "/admin", destination: "https://fourlines.sanity.studio", permanent: false }, ...oldPages],
  // The free vercel.app addresses stay out of search engines; the official domain is not touched.
  headers: async () => [
    { source: "/:path*", headers: PROTECTION },
    { source: "/:path*", has: [{ type: "host", value: ".*\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
  ],
  images: {
    // Pictures uploaded in this site's own Sanity project only.
    remotePatterns: [new URL(`https://cdn.sanity.io/images/${SANITY_PROJECT}/**`)],
    // AVIF first: about a third smaller than WebP for these machine photos.
    formats: ["image/avif", "image/webp"],
    // Sharper than the default 75, still small in AVIF.
    qualities: [85],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
