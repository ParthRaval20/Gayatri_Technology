import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Bound stale CDN copies of the pages that include Google reviews to one day.
  expireTime: 24 * 60 * 60,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
