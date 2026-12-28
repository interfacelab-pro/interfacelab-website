import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Normas de accesibilidad para webs de investigación",
    description: "Cómo saber si la ley afecta a su proyecto o instituto, qué versión de las WCAG se aplica hoy y qué debe publicar un organismo público en Alemania.",
    path: "/guides/website-accessibility-rules",
  },
  title: "¿Qué normas de accesibilidad se aplican a una web de investigación?",
  shortAnswer: "Depende de quién gestione la web. Un organismo del sector público debe hacer accesible su sitio web. La norma de referencia es la EN 301 549, que hoy utiliza las WCAG 2.1 AA. En Alemania, la ley federal o la de cada estado federado añade obligaciones, como una declaración de accesibilidad. Para una entidad privada, la accesibilidad puede ser igualmente una condición de su financiación.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "¿Se aplica la ley a nuestro instituto?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "En un consorcio, pregunte qué socio gestiona la web. La web de una universidad pública está en una situación distinta de la de una asociación privada, aunque ambas muestren el mismo proyecto." },
        {
          type: "table",
          caption: "Primera orientación. Su servicio jurídico debe confirmarla.",
          head: ["Quién gestiona la web", "Situación probable"],
          rows: [
            ["Universidad pública, instituto federal o de un estado federado", "Se aplican las normas del sector público"],
            ["Instituto de derecho privado, con financiación mayoritariamente estatal", "Puede estar incluido: compruebe la financiación y el control"],
            ["Fundación o asociación privada", "A menudo no está incluida: compruebe las condiciones de su subvención"],
            ["Empresa derivada de la investigación (spin-off), independiente", "Normalmente fuera de las normas del sector público"],
          ],
        },
        { type: "p", text: "En Alemania, los organismos federales siguen la ley federal, y los organismos de los estados federados, la ley de su estado. Cada uno de los 16 estados tiene sus propias normas, así que no copie el texto de otro instituto sin comprobarlo." },
      ],
    },
    {
      id: "version",
      title: "¿Qué versión de las WCAG se exige?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Para una web nueva recomendamos desarrollar ya según las WCAG 2.2 AA. Añaden algunos criterios, por ejemplo sobre el tamaño de las zonas en las que se hace clic y sobre los datos que se piden dos veces en un formulario. Indique también en el contrato la versión de la EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "¿Qué debemos publicar?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "La ley de cada estado federado puede ser distinta en ambos puntos. Los vídeos en lengua de signos y los textos en lectura fácil los elaboran proveedores especializados, así que pida presupuesto pronto." },
        { type: "h3", text: "Qué debe explicar una declaración de accesibilidad" },
        {
          type: "list",
          items: [
            "A qué sitio web se refiere y qué norma se ha utilizado",
            "En qué medida cumple la norma el sitio web, y qué partes no la cumplen",
            "Por qué esas partes no son accesibles y dónde hay una alternativa",
            "Cuándo se probó el sitio web y quién lo hizo",
            "Cómo comunicar una barrera y dónde reclamar si la respuesta no resuelve el problema",
          ],
        },
        { type: "p", text: "El proveedor puede entregar los resultados de las pruebas. La declaración es suya, porque de ella responde su entidad." },
      ],
    },
    {
      id: "order",
      title: "¿Qué preguntamos al proveedor?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "Además, sale más barato. Un color con poco contraste se cambia en un minuto en un borrador. Tras el lanzamiento, la misma corrección puede afectar a todas las páginas y al material impreso." },
        {
          type: "list",
          ordered: true,
          items: [
            "¿Según qué norma, versión y nivel desarrollan?",
            "¿Qué pruebas hacen a mano y cuáles con una herramienta?",
            "¿Qué contendrá el informe?",
            "¿Quién corrige los defectos y quién lo paga?",
          ],
        },
        { type: "p", text: "Las herramientas automáticas solo encuentran una parte de los problemas. Una herramienta puede avisar de que una imagen no tiene texto alternativo. No puede avisar de que el texto es incorrecto. Una persona tiene que usar la web con un teclado y un lector de pantalla." },
      ],
    },
    {
      id: "daily-work",
      title: "¿Cómo se mantiene accesible la web?",
      body: [
        { type: "p", text: "Cada contenido nuevo puede añadir una barrera. Estos hábitos evitan muchas de ellas:" },
        {
          type: "list",
          items: [
            "Escriba textos alternativos para las imágenes que aportan información, sobre todo los gráficos.",
            "Use los títulos para estructurar el texto y en el orden correcto.",
            "Escriba enlaces que se entiendan por sí solos. «Informe anual 2026» es mejor que «aquí».",
            "Añada subtítulos a los vídeos.",
            "Publique los resultados primero como páginas web. Un archivo PDF requiere su propio trabajo de accesibilidad.",
          ],
        },
        { type: "p", text: "Forme a todas las personas que editan la web, y repita la formación cuando cambie el equipo." },
      ],
    },
    {
      id: "eaa",
      title: "¿Nos afecta el Acta Europea de Accesibilidad?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Una web que solo informa sobre investigación es un caso distinto de una tienda en línea. Si su web vende entradas, libros o cursos a consumidores, pregunte también por esta ley a su servicio jurídico." },
      ],
    },
    {
      id: "checklist",
      title: "Lista de comprobación",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Indique qué entidad gestiona la web.",
            "Pregunte por escrito a su servicio jurídico si está sujeta a la normativa, y a qué ley.",
            "Ponga en el pliego la norma, su versión y las pruebas.",
            "Reserve dinero para la lengua de signos y la lectura fácil si las necesita.",
            "Decida quién actualiza la declaración.",
          ],
        },
        { type: "p", text: [{ label: "Qué incluir en el pliego de una web de investigación", href: "/guides/website-specification" }] },
        { type: "note", text: legalDisclaimer },
      ],
    },
  ],
  sources: [
    ...legal.wcagLegalVersion.sources,
    ...legal.wcagNext.sources,
    ...legal.whoIsCovered.sources,
    ...legal.ngoExclusion.sources,
    ...legal.signLanguage.sources,
    ...legal.bfsg.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Cómo tratamos la accesibilidad",
    text: "Norma, pruebas, informe y límites, para quien se ocupa de la accesibilidad en su entidad.",
    link: { label: "Nuestras respuestas sobre accesibilidad", href: "/procurement#accessibility" },
  },
};
