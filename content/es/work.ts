import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { links, prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Cómo trabajamos",
  description:
    project?.work.description ??
    "Cómo planificamos una web de investigación: sin herramientas de análisis ni conexiones a terceros, y con cinco preguntas resueltas antes del primer diseño.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Cómo trabajamos",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Puede comprobarlo en esta misma web." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Cuatro decisiones que tomamos aquí",
    labels: { question: "Pregunta", choice: "Elección", reason: "Motivo" },
    items: [
      {
        question: "¿Contamos las visitas?",
        choice: "Sin herramientas de análisis",
        reason: "Sin seguimiento no hay aviso de cookies. A cambio, solo vemos cifras aproximadas de visitas, no lo que se hace en cada página.",
      },
      {
        question: "¿Desde dónde se cargan las tipografías y las imágenes?",
        choice: "Desde nuestra propia dirección",
        reason: "Vienen de interfacelab.pro, como la propia página, y su navegador solo contacta con nuestro proveedor de alojamiento. Así hay menos que explicar a la persona delegada de protección de datos. Abra las herramientas de desarrollo de su navegador y compruébelo.",
      },
      {
        question: "¿Cómo funciona el formulario de contacto?",
        choice: "Con su programa de correo",
        reason: "El formulario escribe un correo que envía usted. Es menos cómodo que un formulario normal, y ningún dato del formulario pasa por nuestra web.",
      },
      {
        question: "¿Qué puede archivar el servicio de contratación?",
        choice: "Una página que se imprime como documento",
        reason: "En papel, la página para contratación conserva sus preguntas, tablas y fecha.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Preguntas que resolvemos mientras cambiar cuesta poco",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Nuestra parte y la suya. Cinco preguntas se resuelven antes del primer diseño.",
    items: [
      { title: "¿Quién aprueba?", text: "Anotamos qué servicio decide sobre qué. En los organismos de investigación, más personas pueden decir que no." },
      { title: "¿Quién va a editar?", text: "El número de personas que editan y su experiencia deciden qué gestor de contenidos conviene." },
      { title: "¿Dónde se pueden guardar los datos?", text: "Un reproductor de vídeo que el servicio de protección de datos rechace no debería llegar nunca al borrador." },
      { title: "¿Cuándo está terminado?", text: "Ambas partes comprueban el resultado con la misma lista escrita." },
      { title: "¿Quién será responsable dentro de cinco años?", text: "Alguien paga el dominio e instala las actualizaciones. Queremos que esa función figure en el documento de entrega." },
    ],
  },

  closing: {
    title: "Vea cómo trabajamos con su web",
    text: `Empiece con una revisión técnica por ${prices.review} sin IVA. Usted conserva una lista ordenada de mejoras.`,
    action: { label: "Pedir una revisión", href: "/contact?offer=technical-review#form" },
    secondary: { label: "Sobre la revisión", href: "/pricing#technical-review" },
  },
};
