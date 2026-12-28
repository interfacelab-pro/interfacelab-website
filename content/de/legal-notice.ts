import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Impressum",
  description: "Impressum der InterfaceLab OÜ: Adresse, Rechtsform, Registernummer, Vertretung und Kontakt.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Anbieter",
    body: [
      {
        type: "facts",
        items: [
          { label: "Unternehmen", value: company.legalName },
          { label: "Rechtsform", value: company.legalForm },
          { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Vertreten durch", value: `${company.representative}, ${company.representativeRole}` },
          { label: "E-Mail", value: company.email },
          { label: "Register", value: company.registerName },
          { label: "Registernummer", value: company.registerNumber },
          { label: "Umsatzsteuer-ID", value: "Nicht vorhanden" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Verantwortlich für den Inhalt",
    body: [{ type: "p", text: `${company.representative}, Adresse wie oben.` }],
  },
  {
    id: "links",
    title: "Links zu anderen Websites",
    body: [
      { type: "p", text: "Unsere Leitfäden verlinken auf Gesetze, Behörden und andere Quellen. Für den Inhalt dieser Websites sind deren Betreiber verantwortlich. Wenn ein Link an die falsche Stelle führt, sagen Sie uns bitte Bescheid." },
    ],
  },
  {
    id: "copyright",
    title: "Urheberrecht",
    body: [
      { type: "p", text: `Texte und Gestaltung dieser Website gehören der ${company.legalName}, sofern nichts anderes angegeben ist. Sie dürfen die Seiten drucken und innerhalb Ihrer Einrichtung weitergeben.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Impressum",
  lead: "Angaben zum Anbieter dieser Website.",
  updated: "2026-12-25",
  sections,
};
