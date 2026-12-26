/**
 * Last step of every build ("postbuild"), for the switch described in lib/project.ts.
 *
 * With SHOW_PROJECT=yes: copies the pictures to out/project/ and sets the line about our work in llms.txt.
 * Otherwise: if private/project/ exists here, fails when out/ or public/ contains a word from its list.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "private/project");
const out = join(root, "out");
const dataFile = join(source, "project.json");
/** Compressed files: only their name is searched, a short word can occur in them by chance. */
const BINARY = /\.(webp|avif|png|jpg|ico|woff2)$/;
const WORK_LINE = /^- Work: .*$/m;

const files = (folder) =>
  readdirSync(folder, { recursive: true })
    .map((name) => join(folder, name))
    .filter((file) => statSync(file).isFile());

if (process.env.SHOW_PROJECT === "yes") {
  const { llms } = JSON.parse(readFileSync(dataFile, "utf8"));
  const target = join(out, "project");
  mkdirSync(target, { recursive: true });
  for (const name of readdirSync(source).filter((name) => name.endsWith(".webp"))) {
    copyFileSync(join(source, name), join(target, name));
  }
  const llmsFile = join(out, "llms.txt");
  const text = readFileSync(llmsFile, "utf8");
  if (!WORK_LINE.test(text)) throw new Error('public/llms.txt has no line that starts with "- Work: ".');
  writeFileSync(llmsFile, text.replace(WORK_LINE, () => llms));
  console.log("Built with the project.");
} else if (existsSync(dataFile)) {
  const { guard } = JSON.parse(readFileSync(dataFile, "utf8"));
  const found = [out, join(root, "public")]
    .flatMap(files)
    .filter((file) => {
      const content = BINARY.test(file) ? "" : readFileSync(file, "utf8");
      const text = `${file.slice(root.length)}\n${content}`.toLowerCase();
      return guard.some((word) => text.includes(word));
    });
  if (found.length > 0) {
    console.error(`SHOW_PROJECT is off, but these files contain a word from its private list:\n${found.join("\n")}`);
    process.exit(1);
  }
}
