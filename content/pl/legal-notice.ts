import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Nota prawna",
  description: "Nota prawna (Impressum) spółki InterfaceLab OÜ: adres, forma prawna, numer w rejestrze, reprezentacja i kontakt.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Usługodawca",
    body: [
      {
        type: "facts",
        items: [
          { label: "Spółka", value: company.legalName },
          { label: "Forma prawna", value: company.legalForm },
          { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Reprezentacja", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
          { label: "Rejestr", value: company.registerName },
          { label: "Numer w rejestrze", value: company.registerNumber },
          { label: "Numer VAT", value: "Brak" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Odpowiedzialność za treść",
    body: [{ type: "p", text: `${company.representative}, adres jak wyżej.` }],
  },
  {
    id: "links",
    title: "Linki do innych stron",
    body: [
      { type: "p", text: "Nasze poradniki odsyłają do przepisów, urzędów i innych źródeł. Za treść tych stron odpowiadają ich operatorzy. Jeśli link prowadzi w niewłaściwe miejsce, prosimy o informację." },
    ],
  },
  {
    id: "copyright",
    title: "Prawa autorskie",
    body: [
      { type: "p", text: `Prawa do tekstów i projektu graficznego tej strony należą do ${company.legalName}, chyba że zaznaczono inaczej. Mogą Państwo drukować podstrony i przekazywać je wewnątrz swojej organizacji.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Nota prawna",
  lead: "Informacje o podmiocie prowadzącym tę stronę (Impressum).",
  updated: "2026-12-25",
  sections,
};
