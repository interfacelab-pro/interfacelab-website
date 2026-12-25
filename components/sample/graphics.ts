/**
 * The data graphics of the sample website, drawn from formulas.
 * Everything is deterministic and runs on the server only.
 */
const TAU = Math.PI * 2;
const bump = (x: number, centre: number, width: number) => Math.exp(-(((x - centre) / width) ** 2));

const ROWS = 30;
const POINTS = 150;
export const ridgeSize = { width: 1200, height: 640 };
const ROW_GAP = 14.6;
const TOP = 206;

/** Loudness at one time (row) and pitch (x), as a height in pixels. */
function loudness(row: number, x: number) {
  const time = row / (ROWS - 1);
  const night = bump(time, 0.5, 0.2);
  const day = 1 - bump(time, 0.5, 0.27);
  const drift = 0.018 * Math.sin(row * 0.7);
  const current = 34 * bump(x, 0.15 + drift, 0.07) * (0.75 + 0.25 * Math.sin(row * 1.3));
  const plants = 58 * day * bump(x, 0.37 - drift, 0.045) * (0.6 + 0.4 * Math.sin(row * 0.9 + 1));
  const chorus =
    night *
    (128 * bump(x, 0.6 + drift, 0.034) +
      92 * bump(x, 0.69 + drift * 0.6, 0.022) * (0.7 + 0.3 * Math.sin(row * 2.1)) +
      54 * bump(x, 0.79 - drift, 0.026));
  const boat = 72 * bump(row, 6, 0.9) * bump(x, 0.27, 0.05) + 60 * bump(row, 25, 0.8) * bump(x, 0.24, 0.06);
  const edge = Math.min(1, x / 0.06, (1 - x) / 0.06);
  const grain =
    (2.6 * Math.sin(x * 61 + row * 2.4) + 2 * Math.sin(x * 97 - row * 1.7) + 1.4 * Math.sin(x * 163 + row * 5.1)) *
    (0.35 + (current + plants + chorus + boat) / 60);
  return edge * (current + plants + chorus + boat + grain + 3);
}

/** One path per row, from noon at the back to noon at the front. */
export const ridges = Array.from({ length: ROWS }, (_, row) => {
  const base = TOP + row * ROW_GAP;
  let previous = 0;
  let path = "";
  for (let i = 0; i <= POINTS; i += 1) {
    const height = Math.round(Math.max(0, loudness(row, i / POINTS)) * 2) / 2;
    path += i === 0 ? `M0 ${base - height}` : `l8 ${previous - height}`;
    previous = height;
  }
  const distance = Math.abs(row / (ROWS - 1) - 0.5);
  return { path, isNight: distance < 0.2 };
});

/** Spokes around a 24-hour clock. Midnight is at the top. */
function spokes(inner: number, reach: number, activity: (hour: number) => number) {
  const count = 144;
  let path = "";
  for (let i = 0; i < count; i += 1) {
    const hour = (i / count) * 24;
    const angle = (i / count) * TAU - Math.PI / 2;
    const jitter = 0.72 + 0.28 * Math.sin(i * 2.3) * Math.sin(i * 0.77);
    const length = 2 + reach * activity(hour) * jitter;
    const point = (radius: number) =>
      `${(400 + Math.cos(angle) * radius).toFixed(1)} ${(400 + Math.sin(angle) * radius).toFixed(1)}`;
    path += `M${point(inner)}L${point(inner + length)}`;
  }
  return path;
}

const around = (hour: number, centre: number, width: number) => {
  const distance = Math.min(Math.abs(hour - centre), 24 - Math.abs(hour - centre));
  return bump(distance, 0, width);
};

export const clock = {
  insects: spokes(232, 140, (h) => around(h, 22.5, 3.4) + 0.55 * around(h, 3.5, 2)),
  plants: spokes(142, 74, (h) => around(h, 13.5, 3.6)),
  gravel: spokes(78, 48, (h) => 0.35 + 0.5 * around(h, 6, 1.6) + 0.4 * around(h, 17, 1.4)),
};
