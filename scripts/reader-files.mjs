/**
 * Writes one page per language for its native reader: English on the left, translation on the right.
 *   node scripts/reader-files.mjs <folder> de fr      (Word files, needs the command "zip")
 *   Questions for the readers, if there are any: <folder>/questions.json, { "de": ["..."] }
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { FIXED, isText, load, textOf } from "./content.mjs";

const NAMES = { de: "German", fr: "French", es: "Spanish", it: "Italian", nl: "Dutch", pl: "Polish" };
const PAGES = [
  ["shared", "Menu, buttons, form and footer"], ["home", "Home"], ["pricing", "Offers and prices"], ["services", "Services"], ["work", "How we work"],
  ["about", "About"], ["contact", "Contact"], ["procurement", "For procurement"], ["guidesIndex", "Guides"], ["guides", "Guides"],
  ["legalNotice", "Legal notice"], ["privacy", "Privacy"], ["accessibility", "Accessibility"],
];
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TAGS = { de: "de-DE", fr: "fr-FR", es: "es-ES", it: "it-IT", nl: "nl-NL", pl: "pl-PL" };
/** One paragraph. `tag` sets the language, so that Word checks the spelling in the right one. */
const paragraph = (text, { style = "", bold = false, tag = "en-GB" } = {}) =>
  `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ""}<w:r><w:rPr>${bold ? "<w:b/>" : ""}<w:lang w:val="${tag}"/></w:rPr><w:t xml:space="preserve">${escape(text)}</w:t></w:r></w:p>`;
const WIDTHS = [700, 4500, 4900];
const row = (cells, header = false) =>
  `<w:tr><w:trPr><w:cantSplit/>${header ? "<w:tblHeader/>" : ""}</w:trPr>${cells.map((cell, index) => `<w:tc><w:tcPr><w:tcW w:w="${WIDTHS[index]}" w:type="dxa"/>${header ? '<w:shd w:val="clear" w:color="auto" w:fill="E8E8E5"/>' : ""}</w:tcPr>${cell}</w:tc>`).join("")}</w:tr>`;
const table = (rows) =>
  `<w:tbl><w:tblPr><w:tblW w:w="10100" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map((side) => `<w:${side} w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${WIDTHS.map((width) => `<w:gridCol w:w="${width}"/>`).join("")}</w:tblGrid>${rows.join("")}</w:tbl>`;
const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const heading = (id, name, size, level) =>
  `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="${level}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${size}"/></w:rPr></w:style>`;
const PARTS = {
  "[Content_Types].xml": `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
  "_rels/.rels": `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
  "word/_rels/document.xml.rels": `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
  "word/styles.xml": `${XML}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="20"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:pPr><w:spacing w:after="40"/></w:pPr></w:style>${heading("Heading1", "heading 1", 36, 0)}${heading("Heading2", "heading 2", 26, 1)}</w:styles>`,
};
function writeWord(file, body) {
  const folder = mkdtempSync(join(tmpdir(), "reader-"));
  for (const part of ["_rels", "word/_rels"]) mkdirSync(join(folder, part), { recursive: true });
  const page = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="900" w:bottom="900" w:left="900" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr>';
  for (const [name, text] of Object.entries({ ...PARTS, "word/document.xml": `${XML}<w:document ${NS}><w:body>${body}${page}</w:body></w:document>` })) writeFileSync(join(folder, name), text);
  rmSync(file, { force: true });
  execFileSync("zip", ["-q", "-X", "-r", resolve(file), "[Content_Types].xml", "_rels", "word"], { cwd: folder });
  rmSync(folder, { recursive: true });
}
const pictures = JSON.parse(readFileSync(new URL("../content/pictures.json", import.meta.url), "utf8"));
const [folder, ...codes] = process.argv.slice(2);
mkdirSync(folder, { recursive: true });
const questionsFile = join(folder, "questions.json");
const questions = existsSync(questionsFile) ? JSON.parse(readFileSync(questionsFile, "utf8")) : {};
const english = await load("en");

for (const code of codes) {
  const content = await load(code);
  const seen = new Set();
  let number = 0;
  let body = "";
  const collect = (en, other, key, rows, isLabel) => {
    if (isText(other)) {
      const [a, b] = [en === undefined ? "" : textOf(en), textOf(other)];
      if ((FIXED.has(key) && !isLabel) || !/\p{L}{2}/u.test(b) || a === b || seen.has(`${a}|${b}`)) return;
      seen.add(`${a}|${b}`);
      number += 1;
      rows.push(row([paragraph(String(number)), paragraph(a), paragraph(b, { bold: true, tag: TAGS[code] })]));
    } else if (typeof other === "object" && other !== null) for (const name of Object.keys(other)) collect(en?.[name], other[name], name, rows, key === "ui");
  };
  const add = (title, en, other) => {
    const rows = [];
    collect(en, other, "", rows);
    if (rows.length > 0) body += paragraph(title, { style: "Heading2" }) + table([row(["No.", "English", NAMES[code]].map((text) => paragraph(text)), true), ...rows]);
  };
  for (const [key, title] of PAGES) {
    if (key === "guides") content.guides.forEach((guide, index) => english.guides[index] && add(`Guide: ${english.guides[index].title}`, english.guides[index], guide));
    else add(title, english[key], content[key]);
  }
  add("Words printed in the pictures", pictures.en, pictures[code]);
  const numbered = (items) => items.map((text, index) => paragraph(`${index + 1}. ${text}`)).join("");
  const intro = [
    paragraph(`Interface Lab website: ${NAMES[code]}`, { style: "Heading1" }),
    paragraph(`Thank you for reading this. English is on the left, the ${NAMES[code]} draft in bold on the right. It is not online yet.`),
    numbered([
      "Please read the right side as a visitor would. Compare with the left side only if something is unclear.",
      'Correct the text directly, with "Track changes" switched on. Or send us the number of the line and your correction.',
      "Most important: wrong meaning, words nobody in a university or public office would use, and sentences that sound translated.",
      "Please do not change prices, dates, names or the numbers of laws. If one looks wrong, tell us.",
    ]),
    questions[code] ? paragraph("Our questions to you", { style: "Heading2" }) + numbered(questions[code]) : "",
  ].join("");
  writeWord(join(folder, `Interface-Lab-${NAMES[code]}.docx`), intro + body);
  console.log(`${code}: ${number} lines`);
}
