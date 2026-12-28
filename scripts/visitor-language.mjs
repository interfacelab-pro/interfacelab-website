/**
 * Opens the home page in the visitor's language. scripts/languages.mjs copies this file to out/_worker.js
 * and fills in the languages that are live. Cloudflare Pages runs it for "/" only (out/_routes.json).
 *
 * Browser in French, or a browser in English in France: / leads to /fr/. Nothing is stored, no cookie is set.
 * Someone who comes from another page of this website, for example through the language button, stays in English.
 * Search engines and link previews are never sent on: they read each language at its own address.
 */
const LIVE = [];

/** Only countries with one clear language of ours. Belgium, Switzerland and Luxembourg follow the browser. */
const COUNTRIES = { DE: "de", AT: "de", LI: "de", FR: "fr", MC: "fr", ES: "es", IT: "it", SM: "it", VA: "it", NL: "nl", PL: "pl" };

const ROBOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|lighthouse|google-|gpt|claude|perplexity|curl|wget/i;

/** "en-GB,fr;q=0.8" -> "en": the language the visitor put first. */
function firstLanguage(header) {
  const [first] = header
    .split(",")
    .map((part) => {
      const [tag, ...options] = part.trim().split(";");
      const quality = options.map((option) => /^\s*q=([\d.]+)/.exec(option)?.[1]).find(Boolean);
      return { code: tag.slice(0, 2).toLowerCase(), quality: quality === undefined ? 1 : Number(quality) };
    })
    .filter(({ code, quality }) => /^[a-z]{2}$/.test(code) && quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return first?.code ?? "";
}

/** The language to open, or null to stay in English. */
export function languageFor(request, live = LIVE) {
  const url = new URL(request.url);
  if (url.pathname !== "/" || !["GET", "HEAD"].includes(request.method)) return null;
  const header = request.headers.get("accept-language") ?? "";
  if (header === "" || ROBOTS.test(request.headers.get("user-agent") ?? "")) return null;
  if (request.headers.get("sec-fetch-site") === "same-origin") return null;
  if ((request.headers.get("referer") ?? "").startsWith(`${url.origin}/`)) return null;
  const browser = firstLanguage(header);
  if (live.includes(browser)) return browser;
  const country = COUNTRIES[request.cf?.country];
  return live.includes(country) ? country : null;
}

const worker = {
  async fetch(request, env) {
    const language = languageFor(request);
    if (language !== null) {
      const { search } = new URL(request.url);
      return new Response(null, { status: 302, headers: { Location: `/${language}/${search}`, "Cache-Control": "private, no-store", Vary: "Accept-Language" } });
    }
    // The browser must ask again next time, because the answer depends on where the visitor comes from.
    const page = await env.ASSETS.fetch(request);
    const response = new Response(page.body, page);
    response.headers.set("Cache-Control", "private, no-cache");
    return response;
  },
};
export default worker;
