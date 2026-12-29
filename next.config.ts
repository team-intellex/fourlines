import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NEXT_DIST lets a second build sit beside a running one.
  distDir: process.env.NEXT_DIST || ".next",
  // Keeps the small "N" badge off the preview.
  devIndicators: false,
  images: {
    // AVIF first: about a third smaller than WebP for these machine photos.
    formats: ["image/avif", "image/webp"],
    // Sharper than the default 75, still small in AVIF.
    qualities: [85],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
