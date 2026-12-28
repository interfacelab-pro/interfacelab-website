import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Web de un proyecto de Horizonte Europa: normas y requisitos",
    description: "Emblema de la UE, declaración de financiación y descargo: qué exige el acuerdo de subvención y qué decidir antes de que acabe la subvención.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "¿Qué necesita la web de un proyecto de Horizonte Europa?",
  shortAnswer: "El emblema de la UE con la declaración de financiación y el descargo de responsabilidad del artículo 17.3 de su acuerdo de subvención. Ninguna norma general obliga a cada proyecto a tener su propia web, pero puede que su plan de trabajo la prevea. En ese caso es vinculante.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "¿Es obligatoria una web del proyecto?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Abra el anexo 1 de su acuerdo de subvención y busque «website». Si figura como entregable, se le aplican la fecha y el contenido que allí consten." },
      ],
    },
    {
      id: "must-show",
      title: "¿Qué debe mostrar la web?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Normas de visibilidad para la web",
          head: ["Elemento", "Norma"],
          rows: [
            ["Emblema de la UE", "Al menos tan destacado como los demás logotipos. No lo modifique ni lo combine con otro logotipo."],
            ["Tamaño", "Al menos 1\u00a0cm de altura, según las orientaciones sobre el emblema"],
            ["Declaración de financiación", "Junto al emblema, escrita completa"],
            ["Descargo de responsabilidad", "El texto del artículo 17.3, con el nombre de su autoridad otorgante"],
            ["Otros logotipos de la UE", "Solo el emblema puede indicar el apoyo de la UE. Algunos programas y empresas comunes exigen además su propio logotipo."],
          ],
        },
        { type: "p", text: "Recomendamos el pie de todas las páginas, porque muchos visitantes nunca ven la página de inicio. Si se incumplen estas normas, la subvención puede reducirse." },
      ],
    },
    {
      id: "content",
      title: "¿Qué debería contener?",
      body: [
        { type: "p", text: "El acuerdo de subvención pide información que llegue a distintos públicos, incluida la ciudadanía. No enumera páginas. Esto es lo que planificaríamos para una web pequeña:" },
        {
          type: "list",
          items: [
            "El objetivo del proyecto en lenguaje claro, en tres frases",
            "Los socios, con enlaces",
            "Resultados y publicaciones, con enlace al repositorio",
            "Noticias y eventos",
            "Un contacto que responda",
            "Número del acuerdo de subvención, emblema, declaración de financiación y descargo de responsabilidad",
            "Aviso legal, página de privacidad y, donde la ley la exija, una declaración de accesibilidad",
          ],
        },
        { type: "p", text: "La publicación de resultados tiene su propia norma: salvo que el consorcio haya acordado otra cosa, avise a los demás socios con al menos 15 días de antelación." },
        { type: "p", text: ["La accesibilidad depende de quién gestione la web. Vea ", { label: "qué normas se aplican", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "¿Cuánto tiempo debe seguir en línea?",
      body: [
        { type: "p", text: "La guía de la UE sobre el acuerdo de subvención no da un número general de años. Dice que el mantenimiento de la web del proyecto puede continuar después del proyecto, si así se exige. Compruebe el anexo 1 y su convocatoria." },
        { type: "p", text: "Decida tres cosas mientras quede presupuesto: quién paga el dominio, quién instala las actualizaciones y quién puede desconectar la web. Una web sencilla se puede convertir en páginas fijas que necesitan poco mantenimiento." },
      ],
    },
    {
      id: "cost",
      title: "¿Puede pagarla la subvención?",
      body: [
        { type: "p", text: "La comunicación forma parte del proyecto, por lo que sus costes pueden ser subvencionables en las condiciones habituales. La web es una compra o una subcontratación, según cómo la describa el anexo 1. Pregunte a su oficina de proyectos antes de encargarla." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Para los importes, vea ", { label: "cuánto cuesta la web de un proyecto de investigación", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Modelo de acuerdo de subvención de Horizonte Europa v1.2, junio de 2026, artículo 17 y anexo 5 (PDF, en inglés)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Comisión Europea: uso del emblema de la UE, orientaciones para perceptores de fondos de la UE (PDF, en inglés)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Comisión Europea: comunicación y visibilidad de la UE (en inglés)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Agencia Ejecutiva Europea de Investigación: cómo mencionar la financiación de la UE (en inglés)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Una web para su proyecto",
    text: "Precios de partida fijos, con la entrega incluida.",
    link: { label: "Opciones y precios", href: "/pricing" },
  },
};
