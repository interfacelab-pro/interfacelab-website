/** Loads the texts of one language from content/<language>/ for the other scripts. */
import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith("@/") ? join(root, specifier.slice(2)) : specifier.startsWith(".") && context.parentURL ? join(dirname(fileURLToPath(context.parentURL)), specifier) : "";
    const file = [`${base}.ts`, join(base, "index.ts")].find((name) => base && existsSync(name) && statSync(name).isFile());
    return file ? { url: pathToFileURL(file).href, shortCircuit: true } : next(specifier, context);
  },
});

export const load = async (code) => (await import(pathToFileURL(join(root, `content/${code}/index.ts`)).href)).content;

/** Values that are the same in every language. */
export const FIXED = new Set(["id", "href", "path", "slug", "autocomplete", "published", "updated", "sourcesChecked", "checked", "type"]);
/** A text is a string, or strings mixed with links. */
export const isText = (value) => typeof value === "string" || (Array.isArray(value) && value.some((part) => typeof part === "string") && value.every((part) => typeof part === "string" || "href" in part) && value.some((part) => typeof part !== "string"));
export const textOf = (value) => (typeof value === "string" ? value : value.map((part) => (typeof part === "string" ? part : part.label)).join(""));
