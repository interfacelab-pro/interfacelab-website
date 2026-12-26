import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Link, RichText } from "@/content/en/types";

/**
 * The project on Home and Work. Its text and pictures are in private/project/, which is not in the
 * repository. Every page also has its own text for a build without the project.
 *
 *   SHOW_PROJECT=yes        build the site with the project; anything else, or nothing: without
 *   PROJECT_CONFIRMED=yes   needed as well for a launch build (SITE_ENV=production) with the project
 *
 * scripts/project.mjs reads the same switch and completes out/ after the build.
 */
export type ProjectImage = {
  src: string;
  srcSet: [file: string, width: number][];
  width: number;
  height: number;
  alt: string;
};

export type ProjectFigure = {
  /** `pair`: wide screen and phone. `wide`: one wide screen. `phones`: a row of phones. */
  layout: "pair" | "wide" | "phones";
  ground: string;
  caption?: string;
  images: ProjectImage[];
};

export type Project = {
  home: { title: string; text: string; link: Link; figure: ProjectFigure };
  work: {
    title: string;
    description: string;
    lead: string;
    link: Link;
    decisionsTitle: string;
    figures: ProjectFigure[];
  };
  /** Sentences on other pages that differ when the project is shown. */
  texts: {
    aboutReferences: string;
    referencesShort: string;
    referencesDetail: RichText;
    picturesNote: string;
  };
};

function load(): Project | null {
  if (process.env.SHOW_PROJECT !== "yes") return null;
  if (process.env.SITE_ENV === "production" && process.env.PROJECT_CONFIRMED !== "yes") {
    throw new Error("SHOW_PROJECT=yes in a launch build also needs PROJECT_CONFIRMED=yes.");
  }
  const file = join(process.cwd(), "private", "project", "project.json");
  if (!existsSync(file)) throw new Error("SHOW_PROJECT=yes, but private/project/project.json is missing.");
  return JSON.parse(readFileSync(file, "utf8")) as Project;
}

export const project = load();
