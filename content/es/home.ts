import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Webs para proyectos de investigación | Interface Lab",
  description: `Webs para proyectos e institutos de investigación, desde ${prices.project} sin IVA. Alojamiento, protección de datos y accesibilidad en una página para contratación.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Webs para la investigación con fondos públicos",
    lead: "Interface Lab diseña y desarrolla webs para proyectos e institutos, y responde a lo que preguntarán los servicios de contratación y de protección de datos.",
    price: `Desde ${prices.project}, sin IVA`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Seis documentos de Interface Lab: oferta, contrato de encargo, desarrollo, informe semanal, informe de accesibilidad e instrucciones.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "Tiene fecha para el lanzamiento, y tres departamentos que pueden frenarlo.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Cada hoja es una página de esta web. La más larga, en azul, responde a esos tres departamentos.",
    items: [
      {
        office: "Contratación",
        question: "¿A quién le compramos?",
        href: "/procurement#supplier",
        answer: "A una empresa estonia, a un precio fijo y por escrito.",
      },
      {
        office: "Protección de datos",
        question: "¿Adónde van los datos?",
        href: "/procurement#data-protection",
        answer: "Al proveedor de alojamiento y al gestor de contenidos que elegimos con usted. La oferta indica dónde. Para la ayuda con IA, los textos van a Anthropic, una empresa estadounidense.",
      },
      {
        office: "Accesibilidad",
        question: "¿Quién hace las pruebas?",
        href: "/procurement#accessibility",
        answer: "Nosotros, a mano y con una herramienta. Usted recibe el informe.",
      },
    ],
    close: { label: "Abrir la página de contratación", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Tres opciones, tres precios de partida",
    items: [
      { name: "Web de proyecto", price: prices.project, text: "Una web que su equipo puede editar.", href: "/pricing#project-site" },
      { name: "Web de instituto", price: prices.institute, text: "Añade una identidad visual y más idiomas.", href: "/pricing#institute-site" },
      { name: "Plataforma", price: prices.platform, text: "Añade acceso de usuarios o una base de datos.", href: "/pricing#platform" },
    ],
    note: "Todos los precios son sin IVA. Podemos añadir una aplicación para Android e iOS, con presupuesto aparte.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Cinco pasos, y lo que usted aporta en cada uno",
    steps: [
      { title: "Llamada", fromYou: "Fecha de lanzamiento y quién da el visto bueno", text: "30 minutos, gratuita." },
      { title: "Oferta", fromYou: "Una persona que decida", text: "un precio fijo, el alcance y los criterios de aceptación, por escrito." },
      { title: "Diseño", fromYou: "Todos los comentarios juntos", text: "todos los tipos de página, para móvil y ordenador. Reúna antes los comentarios de todos los socios." },
      { title: "Desarrollo", fromYou: "Textos o notas, e imágenes", text: "en una web de prueba privada, con un breve informe cada semana." },
      { title: "Lanzamiento", fromYou: "Una comprobación final", text: "usted comprueba la web según los criterios acordados y la acepta. Nosotros entregamos el código, los accesos y las instrucciones." },
    ],
    fold: "Qué hacemos en cada paso",
    note: "Cada oferta contiene un calendario. Depende de su contenido y de sus aprobaciones.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Cuatro documentos que usted conserva",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Oferta", text: "Antes del encargo: precio fijo y alcance" },
      { id: "weekly-report", title: "Informe semanal", text: "Cada semana: qué se ha hecho y qué viene ahora" },
      { id: "accessibility-report", title: "Informe de accesibilidad", text: "En el lanzamiento, con los puntos pendientes" },
      { id: "instructions", title: "Instrucciones", text: "En el lanzamiento, para gestionar la web sin nosotros" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "El código es suyo tras el pago final. El alojamiento y el dominio están a su nombre.",
    link: { label: "¿Y si Interface Lab cesa su actividad?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "¿Cuándo debe estar en línea?",
    action: buttons.contact,
  },
};
