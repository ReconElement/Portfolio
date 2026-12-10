import type { NextConfig } from "next";

// Static export. Vercel (omkarpanda.com) serves it from "/" with `npm run build`;
// the GitHub Pages copy (https://reconelement.github.io/Portfolio/) needs the
// base path, which `npm run build:pages` sets through NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  // GitHub Pages has no image optimiser; serve images as they are.
  images: { unoptimized: true },
};

export default nextConfig;
