import { drawSheet, lightOf, printPage, printSample, round } from "./geometry";
import type { Sheet } from "./geometry";
import pages from "@/content/sheets.json";

/**
 * "Sheets", the artwork of this website. Direction: docs/specs/artwork.md.
 * Each piece appears once, on one page, except the sheets that close the pages. Hidden in print.
 * Colours: --sheet-* in styles/tokens.css. Layout: styles/artwork.css.
 */

type Tone = "white" | "blue";
type Print = { body: string; strong: string };

/** Shares of the sweep, measured down the picture, at which a shade is reached. */
const TURN = [0, 0.3, 0.6, 0.85, 1];

/** Light from above: paper that stands is dark, paper that lies open is bright. */
function Light({ id, tone, sheet }: { id: string; tone: Tone; sheet: Sheet }) {
  const { shade, bend, flat, end } = lightOf(sheet);
  const heights = [shade, ...TURN.map((share) => bend + (flat - bend) * share), end];
  const stops = heights.map((height, index) => ({ height, color: `var(--sheet-${tone}-${index + 1})` }));
  const edges = [shade, bend, flat].map((height, index) => ({ height, color: `var(--sheet-${tone}-edge-${index + 1})` }));
  return (
    <>
      <Shades id={id} stops={stops} />
      <Shades id={`${id}-edge`} stops={edges} />
    </>
  );
}

function Shades({ id, stops }: { id: string; stops: { height: number; color: string }[] }) {
  const first = stops[0].height;
  const last = stops[stops.length - 1].height;
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={round(first)} y2={round(last)}>
      {stops.map(({ height, color }) => (
        <stop key={color} offset={Number(((height - first) / (last - first)).toFixed(3))} stopColor={color} />
      ))}
    </linearGradient>
  );
}

type PaperProps = {
  light: string;
  tone: Tone;
  sheets: Sheet[];
  prints?: Print[];
  /** Fewer, stronger lines in place of `prints` on phones. */
  fewer?: Print[];
};

/** Sheets with the same tone and light are drawn together. */
function Paper({ light, tone, sheets, prints = [], fewer = [] }: PaperProps) {
  const drawn = sheets.map(drawSheet);
  const join = (part: "face" | "side" | "cut") => drawn.map((sheet) => sheet[part]).join("");
  return (
    <>
      <path d={join("side")} fill={`url(#${light}-edge)`} />
      <path d={join("cut")} fill={`var(--sheet-${tone}-cut)`} />
      <path d={join("face")} fill={`url(#${light})`} />
      <Lines tone={tone} prints={prints} className={fewer.length > 0 ? "sheets-from-tablet" : undefined} />
      <Lines tone={tone} prints={fewer} className="sheets-phone" />
    </>
  );
}

function Lines({ tone, prints, className }: { tone: Tone; prints: Print[]; className?: string }) {
  if (prints.length === 0) return null;
  const kind = `sheets-print sheets-print-${tone}`;
  return (
    <g className={className}>
      <path className={kind} d={prints.map((print) => print.body).join("")} />
      <path className={`${kind} sheets-print-strong`} d={prints.map((print) => print.strong).join("")} />
    </g>
  );
}

/* ---------- Home: every page of the website ---------- */

/** Units per word along the sheet. */
const SITE_SCALE = 0.4;
const LONGEST = "/procurement";

const siteSheets = pages.map((page, index) => ({
  page,
  sheet: {
    x: 22 + 90 * index,
    y: 255,
    width: 64,
    height: 420,
    sweep: 170,
    length: page.words * SITE_SCALE + 6,
    thickness: 1.6,
  } satisfies Sheet,
}));

export function SiteSheets({ caption }: { caption: string }) {
  const white = siteSheets.filter(({ page }) => page.path !== LONGEST);
  const blue = siteSheets.filter(({ page }) => page.path === LONGEST);
  const prints = (set: typeof siteSheets) => set.map(({ page, sheet }) => printPage(sheet, page, SITE_SCALE));
  return (
    <figure className="sheets sheets-site">
      <svg className="sheets-picture" viewBox="0 0 1440 850" aria-hidden="true">
        <defs>
          <Light id="site-white" tone="white" sheet={white[0].sheet} />
          <Light id="site-blue" tone="blue" sheet={blue[0].sheet} />
        </defs>
        <g className="sheets-white">
          <Paper light="site-white" tone="white" sheets={white.map(({ sheet }) => sheet)} prints={prints(white)} />
        </g>
        <g className="sheets-blue">
          <Paper light="site-blue" tone="blue" sheets={blue.map(({ sheet }) => sheet)} prints={prints(blue)} />
        </g>
      </svg>
      <figcaption className="sheets-caption">{caption}</figcaption>
    </figure>
  );
}

/* ---------- About: both sides of the table ---------- */

const TABLE = { width: 1440, height: 600, gap: 20 };
const SEATS = [0, 1, 2, 3];

const tableSheets = SEATS.map((seat): Sheet => {
  const width = 196;
  const pitch = 222;
  const sweep = 190;
  const length = 130;
  const thickness = 2;
  const reach = (sweep + length) / 2;
  const row = pitch * (SEATS.length - 1) + width;
  return {
    x: (TABLE.width - row) / 2 - reach + pitch * seat,
    y: (TABLE.height - TABLE.gap) / 2 - thickness - reach,
    width,
    height: 230,
    sweep,
    length,
    thickness,
  };
});

export function TableSheets({ caption }: { caption: string }) {
  const prints = tableSheets.map((sheet, index) => printSample(sheet, index, 7));
  const fewer = tableSheets.map((sheet, index) => printSample(sheet, index, 4));
  return (
    <figure className="sheets sheets-table">
      <svg className="sheets-picture" viewBox={`0 0 ${TABLE.width} ${TABLE.height}`} aria-hidden="true">
        <defs>
          <Light id="table-white" tone="white" sheet={tableSheets[0]} />
          <Light id="table-blue" tone="blue" sheet={tableSheets[0]} />
        </defs>
        <Paper light="table-white" tone="white" sheets={tableSheets} prints={prints} fewer={fewer} />
        <g transform={`rotate(180 ${TABLE.width / 2} ${TABLE.height / 2})`}>
          <Paper light="table-blue" tone="blue" sheets={tableSheets} prints={prints} fewer={fewer} />
        </g>
      </svg>
      <figcaption className="sheets-caption">{caption}</figcaption>
    </figure>
  );
}

/* ---------- The end of the page: one wide blue sheet and three white strips ---------- */

const closingBlue: Sheet = { x: 3, y: 270, width: 230, height: 420, sweep: 210, length: 330, thickness: 3 };

const STRIP = { width: 62, gap: 18 };

const closingWhite = [0, 1, 2].map(
  (index): Sheet => ({
    ...closingBlue,
    x: closingBlue.x + closingBlue.width + STRIP.gap + (STRIP.width + STRIP.gap) * index,
    width: STRIP.width,
  }),
);

/** The same drawing in the same size on every page that ends with it. */
export function ClosingSheets() {
  return (
    <svg className="closing-art" viewBox="0 0 745 545" aria-hidden="true">
      <defs>
        <Light id="closing-blue" tone="blue" sheet={closingBlue} />
        <Light id="closing-white" tone="white" sheet={closingBlue} />
      </defs>
      <Paper light="closing-blue" tone="blue" sheets={[closingBlue]} />
      <Paper light="closing-white" tone="white" sheets={closingWhite} />
    </svg>
  );
}
