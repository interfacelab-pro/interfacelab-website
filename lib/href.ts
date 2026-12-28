import { infoOf, type Language } from "./languages";

/**
 * Internal links are plain <a> elements, so they need the trailing slash the
 * static export serves: "/pricing#compare" becomes "/pricing/#compare".
 */
export function toHref(href: string): string {
  if (!href.startsWith("/")) return href;
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  if (path === undefined || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return href;
  return `${path}/${rest}`;
}

/** "2026-12-25" -> "25 December 2026", in German "25. Dezember 2026". Other text passes through unchanged. */
export function formatDate(value: string, language: Language = "en"): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat(infoOf(language).locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
