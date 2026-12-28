import type { MetadataRoute } from "next";
import { publicPages } from "@/lib/seo";

// Required for metadata files under `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages().map(({ url, updated, languages }) => ({
    url,
    ...(updated ? { lastModified: updated } : {}),
    ...(languages ? { alternates: { languages } } : {}),
  }));
}
