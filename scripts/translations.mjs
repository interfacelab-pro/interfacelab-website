/**
 * Compares every translation in content/<language>/ with content/en/:  node scripts/translations.mjs de fr
 *
 * Errors: a missing or extra text, a changed id, address or date, a missing link.
 * Warnings: numbers that differ, and longer texts that are still English. Read each one.
 */
import { FIXED, isText, load, textOf } from "./content.mjs";

const linksOf = (value) => (typeof value === "string" ? [] : value.filter((part) => typeof part !== "string").map(({ href }) => href).sort());
const numbersOf = (text) => (text.replace(/(\d)[.,\s\u00a0\u202f](?=\d{3}(?!\d))/g, "$1").match(/\d+/g) ?? []).sort().join(" ");

const english = await load("en");
let failed = false;
for (const code of process.argv.slice(2)) {
  const errors = [];
  const warnings = [];
  const compare = (en, other, path, key) => {
    if (other === undefined) return void errors.push(`${path}: missing`);
    if (isText(en) && isText(other)) {
      const [a, b] = [textOf(en), textOf(other)];
      const fixed = (FIXED.has(key) && !path.startsWith("shared.ui.")) || (key === "value" && path.includes(".options."));
      if (fixed && a !== b) errors.push(`${path}: must stay "${a}", is "${b}"`);
      if (linksOf(en).join() !== linksOf(other).join()) errors.push(`${path}: other links than in English`);
      if (!fixed && numbersOf(a) !== numbersOf(b)) warnings.push(`${path}: numbers "${numbersOf(a)}" / "${numbersOf(b)}"`);
      if (!fixed && a === b && a.split(" ").length > 3) warnings.push(`${path}: still English? "${a.slice(0, 70)}"`);
      if (a && !b) errors.push(`${path}: empty`);
      return;
    }
    if (typeof en !== typeof other || Array.isArray(en) !== Array.isArray(other)) return void errors.push(`${path}: other kind of value`);
    if (typeof en !== "object" || en === null) return;
    const extra = Array.isArray(en) && path === "guides" && code === "de";
    if (Array.isArray(en) && en.length !== other.length && !extra) errors.push(`${path}: ${en.length} items in English, ${other.length} here`);
    for (const name of Object.keys(en)) compare(en[name], other[name], path ? `${path}.${name}` : name, name);
    if (!Array.isArray(en)) for (const name of Object.keys(other)) if (!(name in en)) errors.push(`${path}.${name}: not in English`);
  };
  compare(english, await load(code), "", "");
  for (const page of Object.values(await load(code)).flat()) {
    if (page?.meta?.title.length > 65) warnings.push(`${page.meta.path}: title has ${page.meta.title.length} characters`);
    if (page?.meta?.description.length > 165) warnings.push(`${page.meta.path}: description has ${page.meta.description.length} characters`);
  }
  failed ||= errors.length > 0;
  console.log(`${code}: ${errors.length} errors, ${warnings.length} warnings`);
  for (const line of errors) console.log(`  ERROR ${line}`);
  for (const line of warnings) console.log(`  check ${line}`);
}
process.exitCode = failed ? 1 : 0;
