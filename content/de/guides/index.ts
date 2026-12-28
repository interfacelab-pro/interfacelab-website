import type { Guide, Meta } from "../../en/types";
import { bmftrLogoGuide } from "./bmftr-logo-projektwebsite";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Leitfäden für Websites von Forschungsprojekten",
  description: "Fünf Leitfäden für Koordination und Kommunikation: Horizont Europa, Kosten, Leistungsbeschreibung, Barrierefreiheit und BMFTR-Logo.",
  path: "/guides",
};

/** The last guide exists only in German. */
export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide, bmftrLogoGuide];

export const guidesIndex = {
  meta,
  title: "Leitfäden",
  lead: "Für alle, die eine Website beauftragen müssen. Jeder Leitfaden nennt seine Quellen und das Datum, an dem wir sie geprüft haben.",
};
