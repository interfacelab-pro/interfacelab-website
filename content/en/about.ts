import { project } from "@/lib/project";
import type { Meta } from "./types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "About InterfaceLab OÜ",
  description: "Interface Lab is InterfaceLab OÜ, an Estonian company registered in March 2026. Who we are, how we work and when to choose another supplier.",
  path: "/about",
};

export const about = {
  meta,
  title: "A small studio, founded in 2026",
  lead: "We design and build websites for research projects, and say when another supplier suits you better.",

  people: {
    id: "people",
    title: "Who is responsible",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "We are a small team. When a job needs a specialist we don't have, we bring one in. The offer names them, and we stay responsible for the result." },

  howWeWork: {
    id: "how-we-work",
    title: "How we work",
    items: [
      { title: "In writing", text: "Scope, price and decisions." },
      { title: "Every week", text: "A short report: done, next, needed." },
      { title: "With an exit", text: "Handover instructions grow with the project." },
      { title: "With fewer pages", text: "Less to keep up to date." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "When to choose someone else",
    items: [
      { title: "Your university's free project page is enough", text: "Use it." },
      { title: `Your budget is far below ${prices.project}`, text: "Take a template." },
      { title: "You need a site for a whole university", text: "Take a larger team." },
      { title: "You must see completed references", text: project?.texts.aboutReferences ?? "We can name none yet." },
      { title: "TYPO3 is mandatory", text: "Take a specialist." },
    ],
  },

  company: {
    id: "company",
    title: "The company",
    text: `${company.brand} is ${company.legalName}, Estonian register no. ${company.registerNumber}.`,
    facts: [
      { label: "Registered on", value: company.registeredOn },
      { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "You contract with a company inside the EU." },

  closing: { title: "Tell us about your project", action: links.contact },
};
