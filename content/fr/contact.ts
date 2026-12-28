import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Contact",
  description: "Écrivez à contact@interfacelab.pro ou utilisez le formulaire, qui ouvre un e-mail dans votre messagerie. Ce qu’il est utile d’indiquer d’emblée.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Parlez-nous de votre projet",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Utile dans un premier e-mail",
    include: [
      "Le projet, en une phrase",
      "La date de mise en ligne, et sa raison",
      "Les langues et le nombre de partenaires",
      "Votre budget, s’il est fixé",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Et ensuite ?",
    items: [
      "Nous lisons votre e-mail et vous répondons avec nos questions.",
      "Si cela peut convenir, nous vous proposons un appel gratuit de 30 minutes.",
      "Vous recevez une offre écrite, ou la raison pour laquelle nous n’en faisons pas.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["La feuille bleue est encore vide.", "Elle attend votre projet."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} utilise votre e-mail pour vous répondre.`,
    link: links.privacy,
  },
};
