import type { Guide, Meta } from "../../en/types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Poradniki: strony projektów badawczych",
  description: "Dla osób koordynujących projekt lub komunikację: zasady „Horyzontu Europa”, koszt strony, opis przedmiotu zamówienia i dostępność. Cztery poradniki.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Poradniki",
  lead: "Dla osób, które mają zamówić stronę internetową. Każdy poradnik podaje źródła i datę ich sprawdzenia.",
};
