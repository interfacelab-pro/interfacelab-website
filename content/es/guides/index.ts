import type { Guide, Meta } from "../../en/types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Guías para encargar una web de investigación",
  description: "Cuatro guías para coordinación y comunicación: normas de Horizonte Europa, coste de la web de un proyecto, redacción del pliego y accesibilidad.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Guías",
  lead: "Para quien tiene que encargar una web. Cada guía indica sus fuentes y la fecha en que las comprobamos.",
};
