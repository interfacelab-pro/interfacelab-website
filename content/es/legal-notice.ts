import type { Meta, Section } from "../en/types";
import { company } from "./shared";

const meta: Meta = {
  title: "Aviso legal",
  description: "Aviso legal (Impressum) de InterfaceLab OÜ: dirección, forma jurídica, número de registro, representante y contacto.",
  path: "/legal-notice",
};

const sections: Section[] = [
  {
    id: "provider",
    title: "Titular",
    body: [
      {
        type: "facts",
        items: [
          { label: "Empresa", value: company.legalName },
          { label: "Forma jurídica", value: company.legalForm },
          { label: "Dirección", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Representante", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Correo electrónico", value: company.email },
          { label: "Registro", value: company.registerName },
          { label: "Número de registro", value: company.registerNumber },
          { label: "NIF-IVA", value: "No dispone de él" },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Responsable del contenido",
    body: [{ type: "p", text: `${company.representative}, en la dirección indicada arriba.` }],
  },
  {
    id: "links",
    title: "Enlaces a otros sitios web",
    body: [
      { type: "p", text: "Nuestras guías enlazan a leyes, autoridades y otras fuentes. Del contenido de esos sitios web responden sus titulares. Si un enlace lleva a un lugar equivocado, le agradecemos que nos avise." },
    ],
  },
  {
    id: "copyright",
    title: "Derechos de autor",
    body: [
      { type: "p", text: `Los textos y el diseño de este sitio web pertenecen a ${company.legalName}, salvo que se indique lo contrario. Puede imprimir las páginas y reenviarlas dentro de su organización.` },
    ],
  },
];

export const legalNotice = {
  meta,
  title: "Aviso legal",
  lead: "Información sobre el titular de este sitio web (Impressum).",
  updated: "2026-12-25",
  sections,
};
