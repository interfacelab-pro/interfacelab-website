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
  title: "Research deserves better websites",
  lead: "We want your results to be found, read and used. Design, code, accessibility and AI come from one team.",

  people: {
    id: "people",
    title: "Who is responsible",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "We take a project from the first call to the finished website, and you see progress every week. When it needs one more specialist, we bring one in. The offer names them, and we stay responsible for the result." },

  howWeWork: {
    id: "how-we-work",
    title: "What you can expect",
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
      { title: "You need named references", text: project?.texts.aboutReferences ?? "We cannot disclose client names." },
      { title: "TYPO3 is mandatory", text: "Take a specialist." },
    ],
  },

  company: {
    id: "company",
    title: "The company",
    text: `${company.brand} is the brand of ${company.legalName}, registered in Estonia under no. ${company.registerNumber}. It builds fixed-price websites for research projects and institutes, from ${prices.project} net.`,
    facts: [
      { label: "Registered on", value: company.registeredOn },
      { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "You contract with a company inside the EU." },

  closing: { title: "Tell us about your project", action: links.contact },
};
