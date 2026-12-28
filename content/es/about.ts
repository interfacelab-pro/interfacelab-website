import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "Sobre InterfaceLab OÜ",
  description: "Interface Lab es InterfaceLab OÜ, empresa estonia inscrita en marzo de 2026. Quiénes somos, cómo trabajamos y cuándo elegir a otro proveedor.",
  path: "/about",
};

export const about = {
  meta,
  title: "La investigación merece mejores webs",
  lead: "Queremos que sus resultados se encuentren, se lean y se usen. El diseño, el código, la accesibilidad y la IA vienen de un solo equipo.",

  people: {
    id: "people",
    title: "Quién es responsable",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "Llevamos un proyecto desde la primera llamada hasta la web terminada, y usted ve los avances cada semana. Cuando hace falta otro especialista, lo incorporamos. La oferta indica su nombre, y nosotros seguimos respondiendo del resultado." },

  howWeWork: {
    id: "how-we-work",
    title: "Qué puede esperar",
    items: [
      { title: "Por escrito", text: "Alcance, precio y decisiones." },
      { title: "Cada semana", text: "Un breve informe: qué se ha hecho, qué viene ahora y qué necesitamos." },
      { title: "Con el relevo preparado", text: "Las instrucciones de entrega crecen con el proyecto." },
      { title: "Con menos páginas", text: "Así hay menos que mantener al día." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Cuándo elegir a otro proveedor",
    items: [
      { title: "Le basta la página de proyecto gratuita de su universidad", text: "Úsela." },
      { title: `Su presupuesto está muy por debajo de ${prices.project}`, text: "Use una plantilla." },
      { title: "Necesita referencias con nombre", text: project?.texts.aboutReferences ?? "No podemos revelar los nombres de clientes." },
      { title: "TYPO3 es obligatorio", text: "Elija a un especialista." },
    ],
  },

  company: {
    id: "company",
    title: "La empresa",
    text: `${company.brand} es la marca de ${company.legalName}, inscrita en Estonia con el n.º ${company.registerNumber}. Desarrolla webs a precio fijo para proyectos e institutos de investigación, desde ${prices.project} sin IVA.`,
    facts: [
      { label: "Fecha de inscripción", value: company.registeredOn },
      { label: "Dirección", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "El contrato se firma con una empresa de la UE." },

  closing: { title: "Háblenos de su proyecto", action: links.contact },
};
