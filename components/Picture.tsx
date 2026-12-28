type PictureProps = {
  name:
    | `service-${"design" | "build" | "accessibility" | "maintenance" | "migration" | "apps"}`
    | `offer-${"project-site" | "institute-site" | "platform"}`
    | "steps"
    | "people";
  /** On the first screen: loads at once. */
  first?: boolean;
};

/** A band from edge to edge, cropped at the sides on narrower screens; below 40em it has a picture of its own. */
const BAND_WIDE = "(min-width: 40em)";
const BAND_WIDTHS = [1920, 2560, 3840, 5120];
const PHONE_WIDTHS = [480, 800, 1280];
const OFFER_WIDTHS = [320, 640, 960];

/** Height at a width of 2560, and the size of the phone picture. */
const bands = {
  service: { height: 600, phone: { design: [560, 560], build: [560, 480], accessibility: [740, 540], maintenance: [840, 630], migration: [840, 600], apps: [560, 520] } },
  steps: { height: 330, phone: [740, 330] },
  people: { height: 375, phone: [760, 490] },
};

const files = (name: string, widths: number[], type: "avif" | "webp") =>
  widths.map((width) => `/pictures/${name}-${width}.${type} ${width}w`).join(", ");

function sizeOf(name: PictureProps["name"]) {
  if (name === "steps" || name === "people") return bands[name];
  const { height, phone } = bands.service;
  return { height, phone: phone[name.slice("service-".length) as keyof typeof phone] };
}

/** A rendered sheet picture from public/pictures/. Decorative: the text beside it says everything. */
export function Picture({ name, first = false }: PictureProps) {
  const loading = first ? "eager" : "lazy";
  if (name.startsWith("offer-")) {
    const sizes = "(min-width: 85em) 27rem, (min-width: 64em) 32vw, 48vw";
    return (
      <picture>
        <source type="image/avif" srcSet={files(name, OFFER_WIDTHS, "avif")} sizes={sizes} />
        <img
          src={`/pictures/${name}-640.webp`}
          srcSet={files(name, OFFER_WIDTHS, "webp")}
          sizes={sizes}
          width={430}
          height={390}
          alt=""
          loading={loading}
          decoding="async"
        />
      </picture>
    );
  }
  const { height, phone } = sizeOf(name);
  const wide = `${name}-wide`;
  const narrow = `${name}-phone`;
  // Up to 90em the visible middle part is as wide as the screen; the file is 1.78 times wider.
  const sizes = "(min-width: 160em) 100vw, (min-width: 90em) 2560px, 178vw";
  return (
    <picture>
      <source media={BAND_WIDE} type="image/avif" srcSet={files(wide, BAND_WIDTHS, "avif")} sizes={sizes} width={2560} height={height} />
      <source media={BAND_WIDE} srcSet={files(wide, BAND_WIDTHS, "webp")} sizes={sizes} width={2560} height={height} />
      <source type="image/avif" srcSet={files(narrow, PHONE_WIDTHS, "avif")} sizes="100vw" />
      <img
        src={`/pictures/${narrow}-800.webp`}
        srcSet={files(narrow, PHONE_WIDTHS, "webp")}
        sizes="100vw"
        width={phone[0]}
        height={phone[1]}
        alt=""
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}
