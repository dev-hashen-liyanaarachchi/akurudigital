import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export configured for zero-config Cloudflare Pages deployment (`out/` directory)
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
