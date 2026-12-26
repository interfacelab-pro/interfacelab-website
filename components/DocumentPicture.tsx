type DocumentPictureProps = {
  name: "offer" | "weekly-report" | "accessibility-report" | "instructions";
};

const WIDTHS = [280, 560, 1000];
const SIZES = "(min-width: 85em) 17rem, (min-width: 48em) 21vw, (min-width: 37.5em) 40vw, 18rem";

/**
 * A rendered picture from public/documents/. Decorative: the caption names the document.
 * All four share one canvas: same height, same ground line, same left edge.
 */
export function DocumentPicture({ name }: DocumentPictureProps) {
  const files = (type: "avif" | "webp") => WIDTHS.map((w) => `/documents/${name}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={files("avif")} sizes={SIZES} />
      <img
        src={`/documents/${name}-560.webp`}
        srcSet={files("webp")}
        sizes={SIZES}
        width={1000}
        height={958}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
