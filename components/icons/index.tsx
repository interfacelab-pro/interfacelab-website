import type { ReactNode } from "react";

/*
 * Original icon set. 24-unit grid, round caps and joins, and a line that is
 * always 1.25px on screen, whatever the icon size.
 * Two levels: the full-strength line carries the meaning, a quieter line
 * (Quiet) adds detail. One small solid dot (Dot) is the only fill.
 * Rules and usage: docs/specs/icons.md
 */
const LINE = 1.25;

/** Supporting detail. The icon must still read without it. */
function Quiet({ d }: { d: string }) {
  return <path d={d} opacity={0.55} />;
}

function Dot({ x, y, r = 1.4 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;
}

const paths = {
  document: (
    <>
      <path d="M13.25 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V8.75zM13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19" />
      <Quiet d="M9 13h6M9 16.5h3.5" />
    </>
  ),
  hosting: (
    <>
      <path d="M12 17.75c-.6 0-5.75-4.2-5.75-9a5.75 5.75 0 0 1 11.5 0c0 4.8-5.15 9-5.75 9z" />
      <Dot x={12} y={8.75} />
      <Quiet d="M7.6 16.6C5.4 17.1 4 17.9 4 18.75c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5c0-.85-1.4-1.65-3.6-2.15" />
    </>
  ),
  "data-protection": (
    <>
      <path d="M12 2.9l6 2.2c.9.33 1.5 1.15 1.5 2.1v4.5c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V7.2c0-.95.6-1.77 1.5-2.1z" />
      <circle cx={12} cy={10.25} r={1.75} />
      <path d="M12 12v3" />
    </>
  ),
  accessibility: (
    <>
      <circle cx={12} cy={12} r={9} />
      <Dot x={12} y={7.4} r={1.2} />
      <path d="M7.75 10.25c2.7.9 5.8.9 8.5 0M12 11v2.75M9.75 17.25L12 13.75l2.25 3.5" />
    </>
  ),
  handover: (
    <>
      <circle cx={8} cy={16} r={4.75} />
      <path d="M11.36 12.64L20 4M17.25 6.75L20 9.5M14.25 9.75l2.25 2.25" />
    </>
  ),
  maintenance: (
    <path
      d="M10.2 2.1V6a1.8 1.8 0 0 0 3.6 0V2.1A4.75 4.75 0 0 1 14.1 10.76V20a2.1 2.1 0 0 1-4.2 0V10.76A4.75 4.75 0 0 1 10.2 2.1z"
      transform="rotate(45 12 12)"
    />
  ),
  price: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M15.9 9.1a4 4 0 1 0 0 5.8M7.9 10.6h5.25M7.9 13.4h5.25" />
    </>
  ),
  calendar: (
    <>
      <path d="M8.5 4.75h7c3.6 0 5 1.4 5 5v6c0 3.6-1.4 5-5 5h-7c-3.6 0-5-1.4-5-5v-6c0-3.6 1.4-5 5-5zM8 2.75V6.5M16 2.75V6.5" />
      <Quiet d="M3.5 10h17" />
      <Dot x={15.75} y={15.5} />
    </>
  ),
  training: (
    <>
      <path d="M11.1 5.2 3 9.1c-.5.25-.5.95 0 1.2l8.1 3.9c.57.27 1.23.27 1.8 0L21 10.3c.5-.25.5-.95 0-1.2l-8.1-3.9a2.1 2.1 0 0 0-1.8 0z" />
      <path d="M6.25 11.9v4.1c0 1.5 2.6 2.75 5.75 2.75s5.75-1.25 5.75-2.75v-4.1" />
      <Quiet d="M21.35 9.75v5.75" />
    </>
  ),
  migration: (
    <>
      <Quiet d="M9 4.5H7.5a4 4 0 0 0-4 4v7a4 4 0 0 0 4 4H9" />
      <path d="M15 4.5h1.5a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H15M7.5 12h8.75M13 8.75L16.25 12 13 15.25" />
    </>
  ),
  print: (
    <>
      <path d="M7 17.25H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.25a3 3 0 0 1-3 3h-1M7 8V5.25A2.25 2.25 0 0 1 9.25 3h5.5A2.25 2.25 0 0 1 17 5.25V8M7 13.5h10v5.25A2.25 2.25 0 0 1 14.75 21h-5.5A2.25 2.25 0 0 1 7 18.75z" />
      <Dot x={17.6} y={10.9} r={0.8} />
    </>
  ),
  download: (
    <path d="M12 3.5v11.75M7.75 11L12 15.25 16.25 11M4 16.5a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4" />
  ),
  external: (
    <>
      <Quiet d="M10.5 5H8a4 4 0 0 0-4 4v7a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4v-2.5" />
      <path d="M14.25 4H20v5.75M20 4l-8.5 8.5" />
    </>
  ),
  "arrow-right": <path d="M4 12h16M14.5 6.5L20 12l-5.5 5.5" />,
  "chevron-down": <path d="M6 9.25l6 6 6-6" />,
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.75l4.5 4.5L19 7.25" />,
  minus: <path d="M6 12h12" />,
  language: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <Quiet d="M3.5 12h17M12 3.5c2.5 2.4 3.75 5.2 3.75 8.5S14.5 18.1 12 20.5c-2.5-2.4-3.75-5.2-3.75-8.5S9.5 5.9 12 3.5z" />
    </>
  ),
  link: (
    <path d="M10 14a4.25 4.25 0 0 0 6.4.45l3-3a4.25 4.25 0 0 0-6-6l-1.7 1.7M14 10a4.25 4.25 0 0 0-6.4-.45l-3 3a4.25 4.25 0 0 0 6 6l1.7-1.7" />
  ),
  email: (
    <>
      <path d="M8 5h8c3.6 0 5 1.4 5 5v4c0 3.6-1.4 5-5 5H8c-3.6 0-5-1.4-5-5v-4c0-3.6 1.4-5 5-5z" />
      <path d="M4.2 6.9l5.95 4.7a3 3 0 0 0 3.7 0l5.95-4.7" />
    </>
  ),
  info: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M12 11.25v5" />
      <Dot x={12} y={7.9} r={1} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export type IconProps = {
  name: IconName;
  /** Rendered width and height in px: 20 inline, 24 standalone, 48 at most.
      Set the size here, not in CSS, so the line stays 1.25px. */
  size?: number;
  /** Only for an icon that carries meaning no nearby text gives. */
  title?: string;
  className?: string;
};

export function Icon({ name, size = 20, title, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={(LINE * 24) / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
