import type { Guide, Meta } from "../../en/types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Gidsen voor websites van onderzoeksprojecten",
  description: "Vier gidsen voor coördinatie en communicatie: regels van Horizon Europe, kosten van een projectwebsite, programma van eisen en toegankelijkheid.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Gidsen",
  lead: "Voor mensen die een website moeten bestellen. Elke gids noemt de bronnen en de datum waarop we ze hebben gecontroleerd.",
};
