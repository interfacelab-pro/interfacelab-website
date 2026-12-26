const WIDTHS = [480, 800, 1120, 1400];
const SIZES = "(min-width: 64em) 40vw, (min-width: 32em) 32rem, 100vw";
const files = (type: "avif" | "webp") => WIDTHS.map((width) => `/pictures/hero-${width}.${type} ${width}w`).join(", ");

/**
 * The hero object: sheets of paper that sweep like the L of the logo. Decorative.
 * Its ground is exactly --color-ground, so the picture has no visible edge.
 */
export function HeroPicture() {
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
        alt=""
        fetchPriority="high"
      />
    </picture>
  );
}
