import type { NextConfig } from "next";

// Static export for GitHub Pages. The site is served under a base path
// (https://reconelement.github.io/Portfolio/), set with NEXT_PUBLIC_BASE_PATH
// at build time; `npm run build` sets it, `npm run dev` serves from "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  // GitHub Pages has no image optimiser; serve images as they are.
  images: { unoptimized: true },
};

export default nextConfig;
