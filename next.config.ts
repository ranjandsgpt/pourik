import type { NextConfig } from "next";

// Static export for Cloudflare Pages (built from GitHub). Redirects live in public/_redirects.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
