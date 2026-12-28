import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Contact",
  description: "Schrijf naar contact@interfacelab.pro of gebruik het formulier, dat een e-mail opent in uw eigen mailprogramma. Wat handig is in een eerste bericht.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Vertel ons over uw project",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Handig in een eerste e-mail",
    include: [
      "Het project, in één zin",
      "De lanceringsdatum, en waarom",
      "Talen en aantal partners",
      "Uw budget, als dat vaststaat",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Wat er daarna gebeurt",
    items: [
      "We lezen uw e-mail en antwoorden met vragen.",
      "Als het lijkt te passen, stellen we een gratis gesprek van 30 minuten voor.",
      "U krijgt een schriftelijke offerte, of de reden waarom niet.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["Het blauwe vel is nog leeg.", "Het is voor uw project."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} gebruikt uw e-mail om u te antwoorden.`,
    link: links.privacy,
  },
};
