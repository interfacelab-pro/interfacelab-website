import { content as de } from "./de";
import { content as en } from "./en";
import { content as es } from "./es";
import { content as fr } from "./fr";
import { content as it } from "./it";
import { content as nl } from "./nl";
import { content as pl } from "./pl";
import { localizePath, type Language } from "@/lib/languages";

/** Every language has the same structure as content/en/. TypeScript stops the build when a text is missing. */
export type Content = typeof en;

const sources: Record<Language, Content> = { en, de, fr, es, it, nl, pl };

/** Writes links as in English ("/pricing"). This adds the language, so translators never touch an address. */
function localize<T>(value: T, language: Language): T {
  if (Array.isArray(value)) return value.map((item) => localize(item, language)) as T;
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      (key === "href" || key === "path") && typeof item === "string" ? localizePath(item, language) : localize(item, language),
    ]),
  ) as T;
}

const cache = new Map<Language, Content>();

/** Server components only. Client components get their words from components/Words.tsx. */
export function getContent(language: Language): Content {
  const known = cache.get(language);
  if (known) return known;
  const content = localize(sources[language], language);
  cache.set(language, content);
  return content;
}
