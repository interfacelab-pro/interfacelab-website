import type { Guide, Meta } from "../../en/types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Guides pour les sites web de recherche",
  description: "Quatre guides pour la coordination et la communication : règles d’Horizon Europe, coût d’un site de projet, cahier des charges et accessibilité.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Guides",
  lead: "Pour les personnes qui doivent commander un site web. Chaque guide indique ses sources et la date à laquelle nous les avons vérifiées.",
};
