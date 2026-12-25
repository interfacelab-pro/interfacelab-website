import type { Block, Meta } from "./types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "About InterfaceLab OÜ",
  description: "Interface Lab is InterfaceLab OÜ, an Estonian company registered in March 2026. Who we are, how we work and when to choose another supplier.",
  path: "/about",
};

export const about = {
  meta,
  title: "A small studio, founded in 2026",
  lead: "Before you recommend a supplier, you want to know who is behind it. Here is who we are, how we work, and when another supplier suits you better.",

  /** Under the artwork, which shows four sheets on each side. If the team changes, change both. */
  artwork: "Four of us. On your side: purchasing, data protection, accessibility, and you.",

  people: {
    id: "people",
    title: "Who you work with",
    items: [
      { name: company.representative, role: `${company.representativeRole}, ${company.legalName}` },
      { name: "Ahmed", role: "Solution Architect" },
      { name: "Saad", role: "AI Expert" },
      { name: "Waleed", role: "Industrial Design Expert" },
    ],
  },

  size: { id: "size", title: "How many we are", body: [{ type: "p", text: "Four people. Your offer names your contact person, says who is responsible for design, development and accessibility testing, and tells you if a subcontractor takes part." }] as Block[] },

  location: {
    id: "location",
    title: "Where we are",
    text: "Our registered address is in Tallinn, Estonia. You contract with a company inside the EU.",
  },

  howWeWork: {
    id: "how-we-work",
    title: "How we deal with you",
    items: [
      { title: "In writing", text: "Scope, price and decisions are written down. A new colleague on your side can read what was agreed." },
      { title: "Every week", text: "A short report: what was done, what comes next, what we need from you." },
      { title: "With an exit", text: "The handover instructions grow with the project." },
      { title: "With fewer pages", text: "If something is unnecessary, we say so. A small site is easier to keep up to date." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "When to choose someone else",
    items: [
      { title: "Your university has a free project page", text: "Use it if it covers your content." },
      { title: `Your budget is far below ${prices.project}`, text: "A supplier with ready-made templates will serve you better." },
      { title: "You need a site for a whole university", text: "That takes a larger team and a longer record." },
      { title: "You must see completed references", text: "Our first research project is still being built. If your rules need finished ones, we are too early for you." },
      { title: "TYPO3 is mandatory", text: "Choose an agency that works with it every day." },
    ],
  },

  company: {
    id: "company",
    title: "The company",
    text: `${company.brand} is ${company.legalName}, Estonian register no. ${company.registerNumber}.`,
    facts: [
      { label: "Legal form", value: company.legalForm },
      { label: "Registered on", value: company.registeredOn },
      { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
      { label: "Email", value: company.email },
    ],
    link: links.legalNotice,
  },

  closing: { title: "Tell us about your project", action: links.contact },
};
