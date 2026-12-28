import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Colofon",
  description: "Colofon (Impressum) van InterfaceLab OÜ: adres, rechtsvorm, registratienummer, vertegenwoordiger en contact.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Aanbieder",
    body: [
      {
        type: "facts",
        items: [
          { label: "Bedrijf", value: company.legalName },
          { label: "Rechtsvorm", value: company.legalForm },
          { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Vertegenwoordigd door", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
          { label: "Register", value: company.registerName },
          { label: "Registratienummer", value: company.registerNumber },
          { label: "Btw-nummer", value: "Geen" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Verantwoordelijk voor de inhoud",
    body: [{ type: "p", text: `${company.representative}, adres zoals hierboven.` }],
  },
  {
    id: "links",
    title: "Links naar andere websites",
    body: [
      { type: "p", text: "Onze gidsen linken naar wetten, instanties en andere bronnen. De beheerders van die websites zijn verantwoordelijk voor de inhoud ervan. Klopt een link niet, laat het ons dan weten." },
    ],
  },
  {
    id: "copyright",
    title: "Auteursrecht",
    body: [
      { type: "p", text: `De teksten en het ontwerp van deze website zijn van ${company.legalName}, tenzij anders vermeld. U mag de pagina’s afdrukken en binnen uw organisatie doorsturen.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Colofon",
  lead: "Informatie over de aanbieder van deze website (Impressum).",
  updated: "2026-12-25",
  sections,
};
