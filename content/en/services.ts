import type { Link, Meta, RichText } from "./types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Website design, build and maintenance for research",
  description: "What we do for research projects and institutes: website design, development, accessibility testing, maintenance and moving an existing site.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration";
  title: string;
  text: string;
  /** A condition that must stay visible. */
  limit?: string;
  receive: string;
  link?: Link;
  /** Folded. */
  details: RichText;
  need: string;
};

const items: Service[] = [
  {
    id: "design",
    title: "Design",
    text: "Eight partners send eight logos and a folder of texts. We sort it out, then design each type of page.",
    receive: "page structure and approved designs.",
    details: "First we find out who visits the site and what they look for. The designs cover phone and desktop. From the Institute site upwards, you also receive a logo and brand guidelines.",
    need: "one person who collects all comments and decides.",
  },
  {
    id: "build",
    title: "Build",
    text: "Your team should publish a news item without calling a developer. We build with Next.js and the editing system Sanity.",
    receive: "the website, its code, instructions and training.",
    details: "Sanity gets fields for news, people, events and publications. The layout stays intact when many people edit.",
    need: "texts and images, and one future editor who tries the system early.",
  },
  {
    id: "accessibility",
    title: "Accessibility",
    text: "An accessibility statement needs facts. We test the built pages with keyboard, screen reader and an automated tool.",
    receive: "a dated report with method and open points.",
    details: [
      "The facts are what was tested, when, and what is still open. We also check contrast and structure earlier, in the design. ",
      { label: "How we test accessibility", href: "/procurement#accessibility" },
    ],
    need: "the rules that apply to your organisation, confirmed by your legal office.",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    text: "The grant ends, but the website stays online. We install updates, monitor the site and make small changes.",
    receive: "a plan, or work by the hour.",
    link: { label: "Maintenance prices", href: "/pricing#maintenance" },
    details: "If your IT department can do this, let them.",
    need: "the name of the person who answers for the site after the project.",
  },
  {
    id: "migration",
    title: "Migration",
    text: "Nobody supports the old system, or nobody has the password. We move the content, and old links still work.",
    limit: "Not included in the three offers.",
    receive: "a page inventory, moved content and redirects.",
    details: [
      "We list the existing pages and agree with you what to keep. Old addresses lead to the new ones, so links in publications still work. Migration is a separate line in your offer, priced by the amount of content. ",
      { label: "What is not included", href: "/pricing#exclusions" },
    ],
    need: "access to the old site or its hosting, and a decision on what may be deleted. Without access, we look for another way first.",
  },
];

export const services = {
  meta,
  title: "What we do for projects and institutes",
  lead: "Each service ends with something you keep.",
  labels: { receive: "You receive:", need: "We need from you:", fold: "Details and your part" },
  items,
  closing: { title: "See what it costs", action: buttons.seePrices },
};
