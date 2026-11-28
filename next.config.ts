import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // One 404 page for both root layouts (French and English).
  experimental: { globalNotFound: true },
};

export default nextConfig;
