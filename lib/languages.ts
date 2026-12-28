/**
 * Languages of the website. English has no prefix: /pricing/. The others do: /de/pricing/.
 *
 * A native speaker reads every translation before it goes live, so a launch build
 * (SITE_ENV=production) contains only English and the languages named in LANGUAGES_LIVE:
 *   LANGUAGES_LIVE=de,fr
 * Every other build shows all of them. scripts/languages.mjs reads the same switch.
 */
export const languages = [
  { code: "en", name: "English", locale: "en-GB", og: "en_GB" },
  { code: "de", name: "Deutsch", locale: "de-DE", og: "de_DE" },
  { code: "fr", name: "Français", locale: "fr-FR", og: "fr_FR" },
  { code: "es", name: "Español", locale: "es-ES", og: "es_ES" },
  { code: "it", name: "Italiano", locale: "it-IT", og: "it_IT" },
  { code: "nl", name: "Nederlands", locale: "nl-NL", og: "nl_NL" },
  { code: "pl", name: "Polski", locale: "pl-PL", og: "pl_PL" },
] as const;

export type Language = (typeof languages)[number]["code"];

export const translated = languages.map(({ code }) => code).filter((code) => code !== "en");

export const infoOf = (language: Language) => languages.find(({ code }) => code === language) ?? languages[0];

const approved = (process.env.LANGUAGES_LIVE ?? "").split(",").map((code) => code.trim());

/** Server only: the browser does not know the two variables. */
export const liveLanguages: readonly Language[] = languages
  .map(({ code }) => code)
  .filter((code) => code === "en" || process.env.SITE_ENV !== "production" || approved.includes(code));

/** "/pricing#compare" -> "/de/pricing#compare". Files, anchors and other addresses stay as they are. */
export function localizePath(href: string, language: Language): string {
  if (language === "en" || !href.startsWith("/")) return href;
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  if (path === undefined || /\.[a-z0-9]+$/i.test(path)) return href;
  return `/${language}${path === "/" ? "" : path}${rest}`;
}

/** "/de/pricing/" -> { language: "de", path: "/pricing" }. */
export function splitPath(pathname: string): { language: Language; path: string } {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  const language = translated.find((code) => code === first);
  const parts = language ? rest : first ? [first, ...rest] : [];
  return { language: language ?? "en", path: `/${parts.join("/")}` };
}
