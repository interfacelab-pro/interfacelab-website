import type { Guide, Meta } from "../types";
import { costGuide } from "./research-project-website-cost";
import { specificationGuide } from "./website-specification";
import { accessibilityGuide } from "./website-accessibility-rules";

const meta: Meta = {
  title: "Guides for research website projects",
  description: "Three guides for coordinators and communication leads: the cost of a project website, writing a specification, and accessibility rules.",
  path: "/guides",
};

export const guides: Guide[] = [costGuide, specificationGuide, accessibilityGuide];

export const guidesIndex = {
  meta,
  title: "Guides",
  lead: "For people who have to order a website. Each guide names its sources and the date we checked them.",
};
