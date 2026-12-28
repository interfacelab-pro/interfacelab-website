/**
 * Part of "postbuild". Sets lang on the translated pages, because the shared layout says "en".
 *
 * A launch build (SITE_ENV=production) keeps only the languages named in LANGUAGES_LIVE and
 * removes the others and their pictures from out/: a native speaker reads every translation first. See lib/languages.ts.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const source = readFileSync(new URL("../lib/languages.ts", import.meta.url), "utf8");
const codes = [...source.matchAll(/\{ code: "([a-z]{2})"/g)].map(([, code]) => code).filter((code) => code !== "en");
const live = (process.env.LANGUAGES_LIVE ?? "").split(",").map((code) => code.trim()).filter(Boolean);
const unknown = live.filter((code) => code !== "en" && !codes.includes(code));
if (unknown.length > 0) throw new Error(`LANGUAGES_LIVE names unknown languages: ${unknown.join(", ")}`);

for (const code of codes) {
  const folder = join(out, code);
  if (!existsSync(folder)) throw new Error(`Missing ${folder}`);
  if (process.env.SITE_ENV === "production" && !live.includes(code)) {
    const pictures = readdirSync(join(out, "pictures")).filter((name) => name.startsWith(`hero-${code}-`)).map((name) => join(out, "pictures", name));
    for (const name of [folder, `${folder}.html`, `${folder}.txt`, join(out, "documents", code), join(out, `og-image-${code}.png`), ...pictures]) rmSync(name, { recursive: true, force: true });
    console.log(`Left out: ${code}`);
    continue;
  }
  for (const name of readdirSync(folder, { recursive: true }).filter((name) => name.endsWith(".html"))) {
    const file = join(folder, name);
    const html = readFileSync(file, "utf8");
    if (!html.includes('<html lang="en"')) throw new Error(`No <html lang="en"> in ${file}`);
    writeFileSync(file, html.replace('<html lang="en"', `<html lang="${code}"`));
  }
}

// The home page opens in the visitor's language once there is a second one.
const shown = process.env.SITE_ENV === "production" ? codes.filter((code) => live.includes(code)) : codes;
if (shown.length > 0) {
  const worker = readFileSync(new URL("visitor-language.mjs", import.meta.url), "utf8");
  if (!worker.includes("const LIVE = [];")) throw new Error("scripts/visitor-language.mjs has no empty LIVE list");
  writeFileSync(join(out, "_worker.js"), worker.replace("const LIVE = [];", `const LIVE = ${JSON.stringify(shown)};`));
  writeFileSync(join(out, "_routes.json"), JSON.stringify({ version: 1, include: ["/"], exclude: [] }));
}
