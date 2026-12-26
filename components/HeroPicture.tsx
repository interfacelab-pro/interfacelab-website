const WIDTHS = [480, 800, 1120, 1400];
const SIZES = "(min-width: 64em) 40vw, (min-width: 32em) 32rem, 100vw";
const files = (type: "avif" | "webp") => WIDTHS.map((width) => `/pictures/hero-${width}.${type} ${width}w`).join(", ");

/**
 * The hero object: the documents a client gets, as sheets that sweep like the L of the logo.
 * Their titles can be read in the picture, so it has a text alternative.
 * Its ground is exactly --color-ground, so the picture has no visible edge.
 */
export function HeroPicture({ alt }: { alt: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={files("avif")} sizes={SIZES} />
      <img
        className="hero-picture"
        src="/pictures/hero-800.webp"
        srcSet={files("webp")}
        sizes={SIZES}
        width={1400}
        height={1750}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
