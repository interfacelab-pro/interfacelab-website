/** Keeps standard numbers and article references on one line: "EN 301 549", "WCAG 2.2 AA", "Article 6(1)(b)". */
export function keepTogether(text: string): string {
  return text
    .replace(/\bEN 301 549\b/g, "EN\u00a0301\u00a0549")
    .replace(/\bWCAG (2\.\d)(?: (AA?)\b)?/g, (_, version: string, level?: string) => `WCAG\u00a0${version}${level ? `\u00a0${level}` : ""}`)
    .replace(/\bArticle (\d+(?:\(\w+\))*)/g, (_, reference: string) => `Article\u00a0${reference.replaceAll(")(", ")\u2060(")}`);
}
