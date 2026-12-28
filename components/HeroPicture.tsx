import type { Language } from "@/lib/languages";

const WIDTHS = [480, 800, 1120, 1400];
const SIZES = "40vw";
/** Phones and tablets do not show the picture. An empty image keeps them from loading it. */
const EMPTY = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const files = (name: string, type: "avif" | "webp") => WIDTHS.map((width) => `/pictures/${name}-${width}.${type} ${width}w`).join(", ");

/**
 * The hero object: the documents a client gets, as sheets that sweep like the L of the logo.
 * Their titles can be read in the picture, so it has a text alternative.
 * Every language has its own picture with translated words: content/pictures.json.
 * Its ground is exactly --color-ground, so the picture has no visible edge.
 */
export function HeroPicture({ alt, language }: { alt: string; language: Language }) {
  const name = language === "en" ? "hero" : `hero-${language}`;
  return (
    <picture>
      <source media="(max-width: 63.99em)" srcSet={EMPTY} />
      <source type="image/avif" srcSet={files(name, "avif")} sizes={SIZES} />
      <img
        className="hero-picture"
        src={`/pictures/${name}-800.webp`}
        srcSet={files(name, "webp")}
        sizes={SIZES}
        width={1400}
        height={1750}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
