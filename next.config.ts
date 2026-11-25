import type { NextConfig } from "next";

// For GitHub Pages the site is served from /<repo>. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH=/<nom-du-dépôt>; locally it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
