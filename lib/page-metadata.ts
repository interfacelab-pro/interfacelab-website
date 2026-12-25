import type { Metadata } from "next";
import type { Meta } from "@/content/en/types";
import { pageMetadata, type PageMetadataInput } from "@/lib/seo";

/** Content metadata -> Next metadata. The shared image comes from lib/seo.ts. */
export function metadataFor(meta: Meta, extra: Partial<PageMetadataInput> = {}): Metadata {
  return pageMetadata({ ...meta, ...extra });
}
