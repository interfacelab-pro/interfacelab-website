import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Mentions légales",
  description: "Mentions légales (Impressum) d’InterfaceLab OÜ : adresse, forme juridique, numéro d’immatriculation, représentant et contact.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Éditeur du site",
    body: [
      {
        type: "facts",
        items: [
          { label: "Société", value: company.legalName },
          { label: "Forme juridique", value: company.legalForm },
          { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Représentée par", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
          { label: "Registre", value: company.registerName },
          { label: "Numéro d’immatriculation", value: company.registerNumber },
          { label: "Numéro de TVA", value: "Aucun" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Responsable du contenu",
    body: [{ type: "p", text: `${company.representative}, adresse ci-dessus.` }],
  },
  {
    id: "links",
    title: "Liens vers d’autres sites",
    body: [
      { type: "p", text: "Nos guides contiennent des liens vers des lois, des autorités et d’autres sources. Les exploitants de ces sites sont responsables de leur contenu. Si un lien mène au mauvais endroit, merci de nous le signaler." },
    ],
  },
  {
    id: "copyright",
    title: "Droit d’auteur",
    body: [
      { type: "p", text: `Sauf mention contraire, les textes et la conception graphique de ce site appartiennent à ${company.legalName}. Vous pouvez imprimer les pages et les transmettre au sein de votre organisation.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Mentions légales",
  lead: "Informations sur l’éditeur de ce site (Impressum).",
  updated: "2026-12-25",
  sections,
};
