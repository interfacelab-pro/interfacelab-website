import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Kontakt",
  description: "Schreiben Sie an contact@interfacelab.pro oder nutzen Sie das Formular, das eine E-Mail in Ihrem Programm öffnet. Was in die erste Nachricht gehört.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Erzählen Sie uns von Ihrem Projekt",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Hilfreich in der ersten E-Mail",
    include: [
      "Das Projekt, in einem Satz",
      "Der Starttermin und der Grund dafür",
      "Sprachen und Zahl der Partner",
      "Ihr Budget, wenn es feststeht",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Wie es weitergeht",
    items: [
      "Wir lesen Ihre E-Mail und antworten mit Fragen.",
      "Wenn es passen könnte, schlagen wir ein kostenloses Gespräch von 30 Minuten vor.",
      "Sie erhalten ein schriftliches Angebot oder eine begründete Absage.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["Das blaue Blatt ist noch leer.", "Es ist für Ihr Projekt."],
  /** Below the form. */
  company: {
    id: "company",
    text: `Die ${company.legalName} verwendet Ihre E-Mail, um Ihnen zu antworten.`,
    link: links.privacy,
  },
};
