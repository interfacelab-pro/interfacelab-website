import type { Guide, Meta } from "../../en/types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Guide per i siti web di progetti di ricerca",
  description: "Quattro guide per chi coordina e comunica: regole di Orizzonte Europa, costo di un sito di progetto, capitolato e accessibilità, con norme tedesche.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Guide",
  lead: "Per chi deve ordinare un sito web. Ogni guida indica le fonti e la data in cui le abbiamo verificate.",
};
