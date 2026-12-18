import type { NextConfig } from "next";

// Static export so the preview deploys anywhere (Netlify Drop / CLI, no server).
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;
