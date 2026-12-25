import type { MetadataRoute } from "next";
import { fileUrl, isProductionBuild } from "@/lib/seo";

// Required for metadata files under `output: "export"`.
export const dynamic = "force-static";

// Everything may be crawled, AI search crawlers included. Review builds stay
// crawlable on purpose: a crawler must read a page to see its noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isProductionBuild ? { sitemap: fileUrl("/sitemap.xml") } : {}),
  };
}
