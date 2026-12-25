import type { NextConfig } from "next";

// Static export: the built site is plain files that run on any host.
// Security headers must therefore come from the host, not from here.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
