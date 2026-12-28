import { SiteFrame } from "@/components/SiteFrame";
import { languages, localizePath, splitPath } from "@/lib/languages";
import { sitePages } from "@/lib/seo";
import { renderView, viewMetadata } from "@/views";

type PageProps = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;

/** Every page in every language. scripts/languages.mjs takes out what is not approved yet. */
export function generateStaticParams() {
  return languages.flatMap(({ code }) =>
    sitePages
      .filter(({ only }) => !only || only === code)
      .map(({ path }) => ({ path: localizePath(path, code).split("/").filter(Boolean) })),
  );
}

const read = async (params: PageProps["params"]) => splitPath(((await params).path ?? []).join("/"));

export async function generateMetadata({ params }: PageProps) {
  const { path, language } = await read(params);
  return viewMetadata(path, language);
}

export default async function Page({ params }: PageProps) {
  const { path, language } = await read(params);
  return <SiteFrame language={language}>{renderView(path, language)}</SiteFrame>;
}
