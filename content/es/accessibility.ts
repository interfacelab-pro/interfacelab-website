import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Declaración de accesibilidad",
  description: "Según qué norma está hecha interfacelab.pro, cómo la probamos, los resultados y las carencias conocidas, y cómo comunicar una barrera.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Norma",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Esta declaración se refiere al sitio web ${company.domain}. La publicamos de forma voluntaria.` },
    ],
  },
  {
    id: "test",
    title: "Cómo hacemos las pruebas",
    body: [
      { type: "p", text: "Nuestra prueba es una autoevaluación, realizada con ayuda de herramientas de IA. Abarca todas las páginas de la versión inglesa:" },
      {
        type: "list",
        items: [
          "manejo solo con el teclado",
          "orden de lectura y nombres de los controles, leídos en el árbol de accesibilidad del navegador",
          "ampliación al 200\u00a0% y al 400\u00a0%, y mayor espaciado del texto",
          "contraste del texto, los campos y el foco",
          "el ajuste de movimiento reducido",
          "un comprobador automático",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Resultados y carencias conocidas",
    body: [
      { type: "p", text: "Probamos todas las páginas de la versión inglesa el 25 de diciembre de 2026 en Google Chrome, en una versión previa al lanzamiento, según las WCAG 2.2, niveles A y AA. La prueba detectó un fallo, que hemos corregido: los términos alemanes no estaban marcados como alemán. El comprobador automático, axe-core 4.10.3, no indicó ningún error." },
      { type: "p", text: "Después cambió el diseño. El 26 de diciembre de 2026 repetimos estas comprobaciones en todas las páginas de la versión inglesa, en el mismo navegador: el comprobador automático, el manejo con el teclado, el contraste, la ampliación, el texto más grande y el espaciado del texto. Más tarde, ese mismo día, volvimos a comprobarlo y corregimos cuatro puntos: un error del formulario de contacto que no siempre se anunciaba, otros dos términos extranjeros sin marcar, nombres de columnas que se leían dos veces en las tablas en el móvil y una leyenda difícil de leer en el modo de alto contraste." },
      { type: "p", text: "Estos puntos están pendientes:" },
      {
        type: "list",
        items: [
          "Aún no hemos hecho pruebas con un lector de pantalla real, y no ha participado ninguna persona con discapacidad.",
          "Aún no hemos hecho pruebas en Safari, en Firefox ni en teléfonos reales.",
          ...(project ? [project.texts.picturesNote] : []),
          "El formulario de contacto necesita un programa de correo. Si no lo tiene, puede copiar la dirección de correo y su texto. Los botones de copiar necesitan JavaScript, pero la dirección siempre se muestra en la página.",
        ],
      },
      { type: "p", text: "Una prueba así no puede encontrar todas las barreras, por lo que no afirmamos que este sitio web cumpla la norma por completo." },
    ],
  },
  {
    id: "report",
    title: "Comunicar un problema",
    body: [
      { type: "p", text: ["Escriba a ", links.email, ". Díganos de qué página se trata, qué quería hacer y qué navegador o producto de apoyo utiliza. Le diremos qué podemos corregir y, si necesita antes el contenido, se lo enviaremos en otro formato."] },
      { type: "p", text: "El formulario de contacto abre su programa de correo. Si no le funciona, use directamente la dirección de correo." },
    ],
  },
  {
    id: "company",
    title: "Quién publica este sitio web",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Declaración de accesibilidad",
  lead: "Si algo de esta web no le funciona, queremos saberlo.",
  updated: "2026-12-26",
  sections,
};
