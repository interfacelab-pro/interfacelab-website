type DocumentPictureProps = {
  /** `all`: the four documents side by side, for wide screens. The others: one document, for smaller ones. */
  name: "all" | "offer" | "weekly-report" | "accessibility-report" | "instructions";
};

const WIDE = "(min-width: 64em)";
const NARROW = "(max-width: 63.99em)";
/** Stands in for a picture that this screen does not show, so nothing is loaded for it. */
const NOTHING = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

const formats = {
  all: { widths: [1280, 2560], width: 2560, height: 1120, sizes: "(min-width: 85em) 80rem, 94vw", hiddenOn: NARROW },
  single: { widths: [300, 600, 1200], width: 600, height: 760, sizes: "(min-width: 48em) 22vw, (min-width: 37.5em) 43vw, min(24rem, 90vw)", hiddenOn: WIDE },
};

/** A rendered picture from public/documents/. Decorative: the caption names each document. */
export function DocumentPicture({ name }: DocumentPictureProps) {
  const { widths, width, height, sizes, hiddenOn } = formats[name === "all" ? "all" : "single"];
  const files = (type: string) => widths.map((w) => `/documents/${name}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture>
      <source media={hiddenOn} srcSet={NOTHING} />
      <source type="image/avif" srcSet={files("avif")} sizes={sizes} />
      <img
        src={`/documents/${name}-${widths[0]}.webp`}
        srcSet={files("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
