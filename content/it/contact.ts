import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Contatti",
  description: "Scrivete a contact@interfacelab.pro o usate il modulo che apre un’email nel vostro programma di posta. Che cosa indicare nel primo messaggio.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Parlateci del vostro progetto",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Utile nella prima email",
    include: [
      "Il progetto, in una frase",
      "La data di messa online, e il motivo",
      "Lingue e numero di partner",
      "Il budget, se è già fissato",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Che cosa succede dopo",
    items: [
      "Leggiamo la vostra email e rispondiamo con alcune domande.",
      "Se possiamo fare al caso vostro, proponiamo una chiamata gratuita di 30\u00a0minuti.",
      "Ricevete un’offerta scritta, oppure il motivo per cui non la facciamo.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["Il foglio blu è ancora vuoto.", "È per il vostro progetto."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} usa la vostra email per rispondervi.`,
    link: links.privacy,
  },
};
