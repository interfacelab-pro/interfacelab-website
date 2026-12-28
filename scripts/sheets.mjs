/**
 * Measures the pages that components/artwork/Sheets.tsx draws.
 *
 *   npm run sheets         write content/sheets.json from the built site in out/
 *   npm run sheets:check   fail if the drawing no longer matches the built site
 *
 * The launch build (SITE_ENV=production) ends with the same check, through "postbuild".
 * For every other build that step does nothing.
 *
 * Run it after a build. Words are counted inside <main>, without scripts and SVG.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

if (process.argv.includes("--launch") && process.env.SITE_ENV !== "production") process.exit(0);

const root = new URL("../", import.meta.url);
const dataFile = new URL("content/sheets.json", root);
/** The blue sheet. Its caption on Home says that it is the longest. */
const LONGEST = "/procurement";
const TOLERANCE = 0.05;

function read(file) {
  try {
    return readFileSync(new URL(file, root), "utf8");
  } catch {
    console.error(`Missing ${fileURLToPath(new URL(file, root))}. Run "npm run build" first.`);
    process.exit(1);
  }
}

function countWords(html) {
  return html
    .replace(/<(script|svg)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

function measure(path) {
  // The comparison is there twice, for phones and for wide screens. It counts once.
  const main = read(`out${path === "/" ? "" : path}/index.html`)
    .match(/<main[\s\S]*<\/main>/)?.[0]
    .replace(/<table class="compare-table"[\s\S]*?<\/table>/, " ");
  if (!main) throw new Error(`No <main> in ${path}`);
  const sections = [...main.matchAll(/<h2\b/g)].map(({ index }) => countWords(main.slice(0, index)));
  return { path, words: countWords(main), sections };
}

/** The sitemap lists every page, in the order of sitePages in lib/seo.ts. */
const paths = [...read("out/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname.replace(/(.)\/$/, "$1"),
).filter((path) => !/^\/[a-z]{2}(\/|$)/.test(path)); // The drawing shows the English pages.
const measured = paths.map(measure);
const longest = measured.reduce((a, b) => (b.words > a.words ? b : a));
const problems = [];

if (longest.path !== LONGEST) {
  problems.push(`${longest.path} is now the longest page, not ${LONGEST}. The caption on Home is false: change the caption.`);
}

if (process.argv.includes("--check") || process.argv.includes("--launch")) {
  const drawn = JSON.parse(read("content/sheets.json"));
  const drawnPaths = drawn.map(({ path }) => path);
  if (drawnPaths.join() !== paths.join()) problems.push(`Pages drawn: ${drawnPaths.join(" ")}\n  Pages built: ${paths.join(" ")}`);
  for (const { path, words } of measured) {
    const sheet = drawn.find((entry) => entry.path === path);
    if (sheet && Math.abs(sheet.words - words) > words * TOLERANCE) {
      problems.push(`${path} is drawn with ${sheet.words} words and has ${words}. Run "npm run sheets" and build again.`);
    }
  }
} else {
  const lines = measured.map((page) => `  ${JSON.stringify(page)}`);
  writeFileSync(dataFile, `[\n${lines.join(",\n")}\n]\n`);
}

for (const { path, words } of measured) console.log(String(words).padStart(6), path);
if (problems.length > 0) {
  console.error(`\n${problems.map((problem) => `- ${problem}`).join("\n")}`);
  process.exit(1);
}
