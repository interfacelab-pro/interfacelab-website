/**
 * One sheet of paper: it stands, bends with the sweep of the mark and lies open.
 * Direction and reasons: docs/specs/artwork.md.
 *
 * Oblique drawing without perspective. "Across" is horizontal on the page,
 * "out" runs down and to the right at 45 degrees.
 */
export type Sheet = {
  /** Left edge of the standing part. */
  x: number;
  /** Height of the ground at the foot of the standing part. */
  y: number;
  width: number;
  /** Height of the standing part. It must reach beyond the top edge of the picture. */
  height: number;
  sweep: number;
  /** Length of the flat part. */
  length: number;
  /** Paper thickness, seen on the long side and at the cut end. */
  thickness: number;
};

const OUT = 0.5;
/** Position of the curve's handles, as a share of the sweep. */
const HANDLE = 0.4;

export const round = (value: number) => Number(value.toFixed(1));

/** Outlines of a sheet, as SVG path data. `edge` is its left side alone. */
export function drawSheet({ x, y, width, height, sweep, length, thickness }: Sheet) {
  const at = (out: number, up: number, across = 0) =>
    `${round(x + out * OUT + across)} ${round(y - up + out * OUT)}`;
  const handle = HANDLE * sweep;
  const end = sweep + length;
  const left = `M${at(0, height)}L${at(0, sweep)}C${at(0, handle)} ${at(handle, 0)} ${at(sweep, 0)}L${at(end, 0)}`;

  // The underside follows the same sweep, one thickness further out.
  const under = -thickness;
  const underHandle = handle - (1 - HANDLE) * thickness;

  return {
    edge: left,
    face: `${left}h${width}L${at(sweep, 0, width)}C${at(handle, 0, width)} ${at(0, handle, width)} ${at(0, sweep, width)}L${at(0, height, width)}Z`,
    side: `${left}L${at(end, under)}L${at(sweep, under)}C${at(underHandle, under)} ${at(under, underHandle)} ${at(under, sweep)}L${at(under, height)}Z`,
    cut: `M${at(end, 0)}h${width}v${thickness}h${-width}Z`,
  };
}

/** Screen heights at which the light changes: deep shade, start of the sweep, its end, and the cut end. */
export function lightOf({ y, sweep, length }: Pick<Sheet, "y" | "sweep" | "length">) {
  return { shade: y - sweep * 1.7, bend: y - sweep, flat: y + sweep * OUT, end: y + (sweep + length) * OUT };
}

const MARGIN = 0.12;

type PrintedLine = { out: number; share: number };

/**
 * Lines as one path, each placed from the end of the line before it. Pages with the
 * same rhythm then share the same characters, which keeps the compressed page small.
 */
function printLines(sheet: Sheet, lines: readonly PrintedLine[]) {
  const inset = sheet.width * MARGIN;
  let path = "";
  let x = 0;
  let y = 0;
  for (const { out, share } of lines) {
    const left = Math.round(sheet.x + out * OUT + inset);
    // Half a unit down: at full size a line then fills whole pixels and stays crisp.
    const top = Math.round(sheet.y + out * OUT) + 0.5;
    const length = Math.round((sheet.width - inset * 2) * share);
    path += path ? `m${left - x} ${top - y}h${length}` : `M${left} ${top}h${length}`;
    x = left + length;
    y = top;
  }
  return path;
}

export const WORDS_PER_LINE = 20;

/**
 * The print of a real page: one line for every 20 words, and where a section
 * starts, one free line and a strong one. The ragged edge is a fixed formula.
 */
export function printPage(sheet: Sheet, page: { words: number; sections: readonly number[] }, perWord: number) {
  const last = Math.floor(page.words / WORDS_PER_LINE) - 1;
  const starts = new Set(page.sections.map((words) => Math.round(words / WORDS_PER_LINE)));
  const body: PrintedLine[] = [];
  const strong: PrintedLine[] = [];

  for (let line = 1; line <= last; line++) {
    const out = sheet.sweep + line * WORDS_PER_LINE * perWord;
    // The line above a section start stays free. Of two starts in a row, the second is drawn.
    if (line > 1 && starts.has(line + 1)) continue;
    if (starts.has(line)) {
      strong.push({ out, share: 0.42 + 0.3 * Math.abs(Math.sin(line * 4.7)) });
    } else {
      const closing = line === last || starts.has(line + 2);
      const share = closing
        ? 0.35 + 0.3 * Math.abs(Math.sin(line * 3.1))
        : 0.86 + 0.14 * Math.sin(line * 2.3) * Math.sin(line * 0.77);
      body.push({ out, share });
    }
  }
  return { body: printLines(sheet, body), strong: printLines(sheet, strong) };
}

/** A drawn page, not a measured one: a strong line and the text below it, over the same height. */
export function printSample(sheet: Sheet, index: number, lines: number) {
  const body: PrintedLine[] = [];
  const strong: PrintedLine[] = [];
  for (let line = 0; line < lines; line++) {
    const out = sheet.sweep + 18 + (line * 90) / (lines - 1);
    if (line === 0) strong.push({ out, share: 0.5 + 0.12 * ((index * 7) % 3) });
    else if (line === lines - 1) body.push({ out, share: 0.4 + 0.1 * (index % 3) });
    else body.push({ out, share: 0.94 - 0.03 * ((index * 3 + line * 5) % 4) });
  }
  return { body: printLines(sheet, body), strong: printLines(sheet, strong) };
}
