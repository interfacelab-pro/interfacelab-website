import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Precios de webs de investigación: desde 4500\u00a0€",
  description: "Web de proyecto desde 4500\u00a0€, Web de instituto desde 7500\u00a0€, Plataforma desde 12.000\u00a0€, sin IVA. Qué se incluye, qué se paga aparte y cuándo.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Idiomas", project: "Uno", institute: "Más de uno", platform: "Más de uno" },
  { label: "Identidad visual", project: "Con su logotipo", institute: "Logotipo y manual de marca", platform: "Manual ampliado y plantillas" },
  { label: "Optimización para buscadores", project: "Básica", institute: "Ampliada", platform: "Ampliada" },
  { label: "Acceso de usuarios, base de datos u otros sistemas", project: "No incluido", institute: "No incluido", platform: "Según lo acordado" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "¿Cuánto cuesta la web de un proyecto?",
    answer: [
      { type: "p", text: `Una Web de proyecto de Interface Lab cuesta desde ${prices.project} sin IVA. La oferta por escrito fija el precio para el alcance acordado. Si después hay un cambio, damos el precio antes de empezar con él.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "¿Por qué no una web de 700\u00a0€?",
    answer: [
      { type: "p", text: "Si una plantilla ya hecha encaja con su contenido, elíjala. Un precio bajo suele significar un diseño terminado que hay que rellenar por cuenta propia." },
      { type: "p", text: "Nuestro precio cubre un diseño hecho para su proyecto, pruebas manuales de accesibilidad con informe, una sesión de formación para su equipo editor y una entrega documentada por escrito. Compruebe si la oferta más barata menciona estos cuatro puntos." },
    ],
  },
  {
    id: "university-system",
    question: "¿Por qué no el sistema de nuestra universidad?",
    answer: [
      { type: "p", text: "Úselo si cubre sus necesidades. Cuesta menos, y su servicio de informática se ocupa de él." },
      { type: "p", text: "Una web propia tiene sentido cuando varios socios necesitan una dirección neutral, cuando al sistema le falta una función necesaria o cuando la web debe seguir en línea aunque uno de los socios deje de participar. Algunas universidades solo permiten webs externas como excepción, así que pregunte antes." },
    ],
  },
  {
    id: "yearly-cost",
    question: "¿Cuáles son los costes anuales?",
    answer: [
      { type: "p", text: "Alojamiento, dominio, gestor de contenidos y mantenimiento. Un ejemplo para una Web de proyecto o una Web de instituto con Sanity:" },
      {
        type: "table",
        caption: "Costes anuales de funcionamiento, sin IVA, según los precios de los proveedores en diciembre de 2026",
        head: ["Concepto", "Al año"],
        rows: [
          ["Alojamiento estándar en Alemania y un dominio", "unos 105\u00a0€"],
          ["Gestor de contenidos: Sanity, plan gratuito", "0\u00a0$"],
          ["Gestor de contenidos: Sanity, plan de pago, cuatro personas", "720\u00a0$"],
          ["Mantenimiento, Care", prices.careYear],
          ["Mantenimiento, Care Plus", `desde ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "En el plan gratuito de Sanity, todas las personas que editan tienen permisos de administración, por lo que recomendamos el plan de pago para equipos más grandes. Otros sistemas y proveedores tienen otros precios. La oferta detalla los costes de su web." },
      { type: "p", text: ["Nuestra guía hace el cálculo a tres años: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Diseño y desarrollo web para proyectos e institutos de investigación",
  title: "Opciones y precios",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Web de proyecto",
        price: prices.project,
        text: "Para un proyecto subvencionado con noticias, eventos y resultados.",
        limit: "Un idioma. Con su logotipo actual.",
        action: { label: "Preguntar por la Web de proyecto", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Web de instituto",
        price: prices.institute,
        text: "Para un instituto, programa o fundación que necesita una identidad visual y más idiomas.",
        limit: "Logotipo y manual de marca incluidos.",
        action: { label: "Preguntar por la Web de instituto", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Plataforma",
        price: prices.platform,
        text: "Los usuarios inician sesión, buscan datos o envían algo.",
        limit: "Damos el precio tras una llamada para definir el alcance.",
        action: { label: "Preguntar por la Plataforma", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "En todas las opciones",
    items: [
      "Diseño para móvil y ordenador",
      "Un gestor de contenidos, configurado para su equipo",
      "Redacción, traducción y corrección",
      "Traslado del contenido de su web antigua",
      "Desarrollo según WCAG 2.2 AA",
      "Nuestra propia auditoría de accesibilidad, con informe",
      "Adaptación de sus PDF existentes para que sean accesibles",
      "Un formulario de contacto que llega a su buzón",
      "Sin seguimiento por defecto",
      "Una persona de contacto fija",
      "Formación, código, accesos e instrucciones por escrito",
      "Corrección gratuita de defectos, durante al menos 30 días",
    ],
    note: "Usamos IA para trabajar más rápido. Nuestro equipo la dirige y revisa cada texto, y usted lo aprueba. La oferta indica los idiomas, cuántas páginas redactamos y trasladamos, y en cuántos PDF trabajamos.",
  },

  exclusions: {
    id: "exclusions",
    title: "No incluido",
    items: [
      "Fotos, vídeo, imágenes y tipografías de pago",
      "Lengua de signos alemana y lectura fácil",
      "Costes de alojamiento, dominio y licencias",
      "Textos y asesoramiento jurídicos",
      "Aplicaciones para Android e iOS",
    ],
    note: "¿Necesita algo de esto? Le damos un precio aparte o le decimos a qué tipo de especialista acudir.",
  },

  compare: {
    id: "compare",
    title: "En qué se diferencian",
    caption: "Diferencias entre Web de proyecto, Web de instituto y Plataforma",
    feature: "Característica",
    columns: {
      project: { name: "Web de proyecto", price: `desde ${prices.project}` },
      institute: { name: "Web de instituto", price: `desde ${prices.institute}` },
      platform: { name: "Plataforma", price: `desde ${prices.platform}` },
    },
    rows: compareRows,
    note: "La oferta indica el número de tipos de página y de idiomas.",
  },

  payment: {
    id: "payment",
    title: "Cuándo se paga",
    plans: [
      {
        title: "Entidades públicas y proyectos subvencionados",
        steps: [
          { share: "40\u00a0%", when: "Diseño aceptado" },
          { share: "40\u00a0%", when: "Desarrollo aceptado" },
          { share: "20\u00a0%", when: "Tras el lanzamiento" },
        ],
      },
      {
        title: "Entidades privadas",
        steps: [
          { share: "30\u00a0%", when: "Con el encargo" },
          { share: "40\u00a0%", when: "Diseño aprobado" },
          { share: "30\u00a0%", when: "En el lanzamiento" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Pago, defectos y cancelación", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Mantenimiento opcional",
    /** Name in the structured data. */
    name: "Mantenimiento",
    plans: maintenancePlans,
    nights: "Sin servicio por la noche ni en fin de semana.",
    /** {plan} becomes the name of the plan. */
    planFold: "Qué incluye {plan}",
    unusedHours: "Horas no utilizadas",
    fold: "Horario, trabajo adicional y opción sin plan",
    details: [
      `${officeHours} Los plazos de ambos planes son de respuesta y de inicio, no de reparación.`,
      "Los cambios fuera del alcance acordado o de las horas incluidas se acuerdan antes por escrito. Usted recibe un registro de las horas.",
      "Usted paga el alojamiento, el dominio y, en su caso, el gestor de contenidos directamente al proveedor.",
      "En un proyecto subvencionado, Care puede durar hasta el final del proyecto, con un máximo de 36 meses. Compruebe si su entidad financiadora acepta el pago por adelantado.",
      "Sin plan, su servicio de informática puede instalar las actualizaciones con nuestras instrucciones. O puede encargarlas una a una, a la tarifa por hora.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Trabajo adicional",
    price: prices.hourly,
    unit: "por hora",
  },

  technicalReview: {
    id: "technical-review",
    title: "Revisión técnica",
    price: prices.review,
    text: "Comprobamos la velocidad, la facilidad de uso, la accesibilidad y la tecnología de su web. Usted conserva una lista escrita y ordenada de cambios.",
    limits: ["Se descuenta si encarga un proyecto en un plazo de 90 días.", "No sustituye a una auditoría independiente."],
    action: { label: "Pedir una revisión", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Otras preguntas", items: questions },

  closing: {
    title: "¿Qué fecha figura en su plan de trabajo?",
    action: links.contact,
    secondary: links.procurement,
  },
};
