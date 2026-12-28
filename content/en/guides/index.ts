import type { Guide, Meta } from "../types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";
import { horizonGuide } from "./horizon-europe-project-website";

const meta: Meta = {
  title: "Guides for research website projects",
  description: "Four guides for coordinators and communication leads: Horizon Europe rules, the cost of a project website, writing a specification, and accessibility.",
  path: "/guides",
};

export const guides: Guide[] = [horizonGuide, costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Guides",
  lead: "For people who have to order a website. Each guide names its sources and the date we checked them.",
};
