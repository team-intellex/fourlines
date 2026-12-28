import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first: about a third smaller than WebP for these machine photos.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
