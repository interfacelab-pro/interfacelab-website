import type { Meta, Section } from "./types";
import { company } from "./shared";

const meta: Meta = {
  title: "Legal notice",
  description: "Legal notice (Impressum) of InterfaceLab OÜ: address, legal form, register number, representative and contact.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Provider",
    body: [
      {
        type: "facts",
        items: [
          { label: "Company", value: company.legalName },
          { label: "Legal form", value: company.legalForm },
          { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Represented by", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Email", value: company.email },
          { label: "Register", value: company.registerName },
          { label: "Register number", value: company.registerNumber },
          { label: "VAT ID", value: "None held" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Responsible for the content",
    body: [{ type: "p", text: `${company.representative}, address as above.` }],
  },
  {
    id: "links",
    title: "Links to other websites",
    body: [
      { type: "p", text: "Our guides link to laws, authorities and other sources. The operators of those websites are responsible for their content. If a link leads somewhere wrong, please tell us." },
    ],
  },
  {
    id: "copyright",
    title: "Copyright",
    body: [
      { type: "p", text: `Texts and design of this website belong to ${company.legalName}, unless stated otherwise. You may print the pages and forward them inside your organisation.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Legal notice",
  lead: "Information about the provider of this website (Impressum).",
  updated: "2026-12-25",
  sections,
};
