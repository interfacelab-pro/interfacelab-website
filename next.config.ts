import type { NextConfig } from "next";

// A launch build can be indexed by search engines, so it needs a second, deliberate yes.
if (process.env.SITE_ENV === "production" && process.env.LAUNCH_CONFIRMED !== "yes") {
  console.error(
    "\nThis is a launch build: search engines may index it. To build it on purpose, also set LAUNCH_CONFIRMED=yes." +
      "\nFor a test address, run the build without SITE_ENV=production.\n",
  );
  process.exit(1);
}

// Static export: the built site is plain files that run on any host.
// Security headers must therefore come from the host, not from here.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
