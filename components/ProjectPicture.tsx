import type { ProjectFigure } from "@/lib/project";

type ProjectPictureProps = { figure: ProjectFigure };

const SIZES = {
  pair: ["(min-width: 37.5em) 69vw, 1px", "(min-width: 37.5em) 15vw, 78vw"],
  wide: ["(min-width: 37.5em) 80vw, 152vw"],
  phones: ["(min-width: 48em) 24vw, 78vw"],
};

/** Real screens on a ground of their own colour. scripts/project.mjs puts the files into out/. */
export function ProjectPicture({ figure }: ProjectPictureProps) {
  const { layout, ground, images, caption } = figure;
  return (
    <figure className="project-figure">
      <div className={`project-stage project-${layout}`} style={{ background: ground }}>
        {images.map((image, index) => (
          <img
            className="project-screen"
            key={image.src}
            src={`/project/${image.src}`}
            srcSet={image.srcSet.map(([file, width]) => `/project/${file} ${width}w`).join(", ")}
            sizes={SIZES[layout][index] ?? SIZES[layout][0]}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      {caption ? <figcaption className="project-caption">{caption}</figcaption> : null}
    </figure>
  );
}
