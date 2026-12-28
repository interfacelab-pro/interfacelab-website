import type { Link, Meta, RichText } from "./types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Website design, build and maintenance for research",
  description: "What we do for research projects and institutes: website design, development, accessibility, maintenance, migration, and apps for Android and iOS.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration" | "apps";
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
    text: "Your team should publish a news item without calling a developer. We choose the technology and the editing system to fit your project.",
    receive: "the website, its code, instructions and training.",
    details: "For the technology, Next.js and Astro are two options among several. The editing system can be Sanity, another product or one built for you. It has fields for news, people, events and publications. The layout stays intact when many people edit.",
    need: "texts or notes, images, and one future editor who tries the system early.",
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
    text: "Nobody supports the old system, or nobody has the password. We move the agreed pages and redirect their old links.",
    limit: "Included in all three offers.",
    receive: "a page inventory, moved content and redirects.",
    details: [
      "We list the existing pages and agree with you what to keep. If you control the old address, links to moved pages lead to the new ones. The offer states how many pages we move. ",
      { label: "What every offer includes", href: "/pricing#included" },
    ],
    need: "access to the old site or its hosting, and a decision on what may be deleted. Without access, we look for another way first.",
  },
  {
    id: "apps",
    title: "Apps",
    text: "Some projects need an app as well as a website, for example to collect data offline. We build it for Android and iOS.",
    limit: "An extra to your website, quoted separately.",
    receive: "the app, its code and instructions.",
    link: { label: "Ask about an app", href: "/contact?offer=app#form" },
    details: [
      "Often a good website is enough, and we say so. An app helps with work offline, with sensors or with regular tasks for participants. App and website can share one editing system. ",
      { label: "What to know before you order an app", href: "/procurement#apps" },
    ],
    need: "a description of what people should do with the app, and accounts at Apple and Google in your organisation's name.",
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
