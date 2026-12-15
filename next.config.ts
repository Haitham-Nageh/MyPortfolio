import type { NextConfig } from "next";

// The site is fully static: `next build` emits ./out, which works on Vercel and Render Static Sites.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // images in /public/certs are pre-optimized WebP
  poweredByHeader: false,
};

export default nextConfig;
