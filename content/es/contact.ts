import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Contacto",
  description: "Escriba a contact@interfacelab.pro o use el formulario, que abre un mensaje en su programa de correo. Qué incluir en el primer mensaje.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Háblenos de su proyecto",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Útil en un primer correo",
    include: [
      "El proyecto, en una frase",
      "La fecha de lanzamiento, y por qué",
      "Los idiomas y el número de socios",
      "El presupuesto, si está fijado",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Qué ocurre después",
    items: [
      "Leemos su correo y respondemos con preguntas.",
      "Si puede encajar, proponemos una llamada gratuita de 30\u00a0minutos.",
      "Recibe una oferta por escrito o el motivo por el que no la hacemos.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["La hoja azul aún está vacía.", "Es para su proyecto."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} usa su correo para responderle.`,
    link: links.privacy,
  },
};
