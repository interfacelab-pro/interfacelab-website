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

export function isExternal(href: string): boolean {
  return /^https?:/.test(href);
}

/** "2026-12-25" -> "25 December 2026". Other text passes through unchanged. */
export function formatDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
