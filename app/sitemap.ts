import type { MetadataRoute } from "next";
import { pageUrl, sitePages } from "@/lib/seo";

// Required for metadata files under `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map(({ path, updated }) => ({
    url: pageUrl(path),
    ...(updated ? { lastModified: updated } : {}),
  }));
}
