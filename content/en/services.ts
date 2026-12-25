import type { Meta } from "./types";
import { buttons, prices } from "./shared";

const meta: Meta = {
  title: "Website design, build and maintenance for research",
  description: "What we do for research projects and institutes: website design, development, accessibility testing, maintenance and moving an existing site.",
  path: "/services",
};

const compare = { label: "Compare the offers", href: "/pricing#compare" };

export const services = {
  meta,
  title: "What we do for projects and institutes",
  lead: "Each service ends with something you keep and can hand to someone else.",
  labels: { receive: "You receive", need: "We need from you" },
  items: [
    {
      id: "design",
      title: "Design",
      text: "Eight partners send eight logos and a folder of texts. We sort out who visits the site and what they look for. Then we design each type of page, for phone and desktop.",
      receive: "Page structure and approved designs. A logo and brand guidelines, from the Institute site upwards.",
      need: "One person who collects all comments and decides.",
      link: compare,
    },
    {
      id: "build",
      title: "Build",
      text: "Your team should publish a news item without calling a developer. We build with Next.js and Sanity, an editing system with fields for news, people, events and publications. The layout stays intact when many people edit.",
      receive: "The website, its source code, instructions and a training session.",
      need: "Texts and images, and one future editor who tries the system early.",
      link: compare,
    },
    {
      id: "accessibility",
      title: "Accessibility",
      text: "A statement on accessibility needs facts: what was tested, when, and what is still open. We check contrast and structure in the design, and test the built pages with keyboard, screen reader and an automated tool.",
      receive: "A dated report with the method and the open points.",
      need: "The rules that apply to your organisation, confirmed by your legal office.",
      link: { label: "How we test accessibility", href: "/procurement#accessibility" },
    },
    {
      id: "maintenance",
      title: "Maintenance",
      text: "The grant ends and the team moves on, but the website stays online. We install updates, monitor the site and make small changes. If your IT department can do this, let them.",
      receive: `Care for ${prices.careMonth} a month, Care Plus from ${prices.carePlusMonth} a month, or single orders at ${prices.hourly} an hour.`,
      need: "The name of the person who answers for the site after the project.",
      link: { label: "Maintenance and its price", href: "/pricing#maintenance" },
    },
    {
      id: "migration",
      title: "Migration",
      text: "The old system is no longer supported, or nobody has the password. We list the existing pages, agree what to keep and move it. The work is not included in our three offers. It is a separate line in your offer, priced by the amount of content. Old addresses lead to the new ones, so links in publications still work.",
      receive: "A page inventory, the moved content and the redirects.",
      need: "Access to the old site, and a decision on what may be deleted.",
      link: { label: "What is not included", href: "/pricing#exclusions" },
    },
  ],
  closing: { title: "See what it costs", action: buttons.seePrices },
};
