import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Note legali",
  description: "Note legali (Impressum) di InterfaceLab OÜ: indirizzo, forma giuridica, numero di registro, rappresentante e contatti.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Titolare del sito",
    body: [
      {
        type: "facts",
        items: [
          { label: "Società", value: company.legalName },
          { label: "Forma giuridica", value: company.legalForm },
          { label: "Indirizzo", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Rappresentata da", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Email", value: company.email },
          { label: "Registro", value: company.registerName },
          { label: "Numero di registro", value: company.registerNumber },
          { label: "Partita IVA", value: "Non attribuita" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Responsabile dei contenuti",
    body: [{ type: "p", text: `${company.representative}, indirizzo come sopra.` }],
  },
  {
    id: "links",
    title: "Link ad altri siti",
    body: [
      { type: "p", text: "Le nostre guide contengono link a leggi, autorità e altre fonti. Dei contenuti di quei siti rispondono i rispettivi gestori. Se un link porta nel posto sbagliato, segnalatecelo." },
    ],
  },
  {
    id: "copyright",
    title: "Diritto d’autore",
    body: [
      { type: "p", text: `Testi e design di questo sito appartengono a ${company.legalName}, salvo diversa indicazione. Potete stampare le pagine e inoltrarle all’interno della vostra organizzazione.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Note legali",
  lead: "Informazioni sul titolare di questo sito web (Impressum).",
  updated: "2026-12-25",
  sections,
};
