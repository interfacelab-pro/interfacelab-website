import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), sociedad de responsabilidad limitada estonia",
  registerNumber: "17448288",
  registerName: "Registro Mercantil de Estonia",
  registeredOn: "2 de marzo de 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estonia",
  representative: "Faisal Qayyum",
  representativeRole: "Miembro del consejo de dirección",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "4500\u00a0€",
  institute: "7500\u00a0€",
  platform: "12.000\u00a0€",
  review: "290\u00a0€",
  hourly: "85\u00a0€",
  careMonth: "99\u00a0€",
  careYear: "1188\u00a0€",
  carePlusMonth: "500\u00a0€",
  carePlusYear: "6000\u00a0€",
  vatNote: "Precios sin IVA, que se añade cuando corresponde.",
};

/**
 * Maintenance plans, smaller one first. Used by /pricing and /procurement.
 * Both plans have the same fields, and `terms` has the same labels in the same order.
 * /pricing shows `changes` and the term in the open and folds the rest.
 * /procurement prints `terms` as a table.
 */
export const maintenancePlans = [
  {
    id: "care",
    name: "Care",
    prefix: "",
    price: prices.careMonth,
    unit: "al mes",
    perYear: `${prices.careYear} al año, con factura anual por adelantado`,
    text: "Para una web terminada.",
    changes: "3 horas de pequeños cambios al año",
    includes: [
      "Cuatro rondas de actualizaciones planificadas al año, cada una con una prueba de las páginas principales",
      "Correcciones de seguridad críticas que afecten a su web",
      "Comprobación automática de que la web está en línea",
      "Una exportación mensual del contenido y una prueba de restauración al año",
      "Un breve informe escrito cada año",
    ],
    terms: [
      { label: "Pequeños cambios", value: "3 horas al año" },
      { label: "Respuesta a solicitudes", value: "En un plazo de 2 días laborables" },
      { label: "Web caída", value: "Empezamos en el plazo de 1 día laborable" },
      { label: "Duración", value: "12 meses, sin renovación automática" },
      { label: "Preaviso", value: "No hace falta: termina en la fecha acordada" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "Desde",
    price: prices.carePlusMonth,
    unit: "al mes",
    perYear: `Desde ${prices.carePlusYear} al año`,
    text: "Para una web que cambia cada mes.",
    changes: "4 horas de pequeños cambios al mes",
    includes: [
      "Todo lo que incluye Care, con actualizaciones cada mes",
      "Ayuda con el contenido y pequeñas funciones nuevas, dentro de las horas mensuales",
      "Paso a nuevas versiones principales, dentro de las horas mensuales",
      "Un control puntual de accesibilidad cada trimestre",
      "Un breve informe mensual, una persona de contacto fija y otra que la sustituye",
    ],
    terms: [
      { label: "Pequeños cambios", value: "4 horas al mes; las no utilizadas valen hasta el final del trimestre" },
      { label: "Respuesta a solicitudes", value: "En un plazo de 1 día laborable" },
      { label: "Web caída", value: "Empezamos el mismo día laborable si nos avisan antes de las 12:00; si no, el siguiente" },
      { label: "Duración", value: "3 meses como mínimo; después, mes a mes" },
      { label: "Preaviso", value: "1 mes, con efecto a final de mes" },
    ],
    /** Part of "Small changes" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "Valen hasta el final del trimestre",
  },
];

export const officeHours =
  "Trabajamos de lunes a viernes, de 9:00 a 17:00 (hora central europea), salvo los festivos de Estonia y los días de cierre que anunciamos con antelación.";

export const maintenanceHours = `${officeHours} Los plazos indicados arriba son de respuesta y de inicio, no de reparación. No hay servicio por la noche ni en fin de semana.`;

export const links = {
  home: { label: "Inicio", href: "/" },
  pricing: { label: "Opciones y precios", href: "/pricing" },
  services: { label: "Servicios", href: "/services" },
  procurement: { label: "Contratación", href: "/procurement" },
  /** "Work" again, once the page shows a project. */
  work: { label: "Cómo trabajamos", href: "/work" },
  about: { label: "Empresa", href: "/about" },
  contact: { label: "Contacto", href: "/contact" },
  guides: { label: "Guías", href: "/guides" },
  legalNotice: { label: "Aviso legal", href: "/legal-notice" },
  privacy: { label: "Privacidad", href: "/privacy" },
  accessibility: { label: "Accesibilidad", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Principal",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, inicio",
  menu: "Menú",
};

export const footer = {
  groups: [
    {
      title: "Páginas",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Información legal", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} es ${company.legalName}, ${company.registerName}, n.º ${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Esta web no usa cookies ni herramientas de análisis.",
};

export const buttons = {
  seePrices: { label: "Ver opciones y precios", href: "/pricing" },
  procurement: { label: "Para contratación y protección de datos", href: "/procurement" },
  contact: { label: "Contactar", href: "/contact" },
  costGuide: { label: "Cuánto cuesta la web de un proyecto de investigación", href: "/guides/research-project-website-cost" },
  print: "Imprimir o guardar en PDF",
  emailPage: "Enviar esta página por correo",
  copyLink: "Copiar enlace",
  linkCopied: "Enlace copiado",
  copyAddress: "Copiar dirección",
  addressCopied: "Dirección copiada",
  copyMessage: "Copiar mensaje",
  messageCopied: "Mensaje copiado",
  copyFallback: "Pulse Ctrl+C o Cmd+C para copiar",
  linkToAnswer: "Enlace a esta respuesta",
  openAll: "Abrir todas las respuestas",
  closeAll: "Cerrar todas las respuestas",
  fullAnswer: "Respuesta completa",
};

export const ui = {
  skipLink: "Ir al contenido",
  contents: "Contenido",
  updated: "Actualizado el",
  published: "Publicado el",
  sources: "Fuentes",
  sourcesChecked: "Fuentes comprobadas el",
  breadcrumb: "Ruta de navegación",
  otherGuides: "Otras guías",
  pendingLabel: "Por confirmar",
  from: "Desde",
  fromYou: "Usted aporta:",
  /** Label of the language button. */
  language: "Idioma",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "Puede escribirnos en español. Respondemos en inglés.",
  translationNote: "Esta es una traducción. La versión vinculante es la inglesa.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "¿Prefiere un formulario?",
  explanation: "No nos envía nada: abre un correo, y usted lo envía.",
  requiredHint: "Campos obligatorios, salvo los marcados como opcionales.",
  optional: "(opcional)",
  fields: {
    name: { label: "Su nombre", autocomplete: "name", required: true },
    organisation: { label: "Entidad o proyecto", autocomplete: "organization", required: false },
    topic: {
      label: "¿De qué se trata?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Aún no lo sé" },
        { value: "project-site", label: "Web de proyecto" },
        { value: "institute-site", label: "Web de instituto" },
        { value: "platform", label: "Plataforma" },
        { value: "app", label: "Aplicación para Android e iOS" },
        { value: "technical-review", label: "Revisión técnica" },
      ],
    },
    deadline: {
      label: "Fecha de lanzamiento",
      hint: "Por ejemplo: marzo de 2027",
      required: false,
    },
    message: { label: "Mensaje", hint: "Qué necesita y qué existe ya", required: true },
  },
  submit: "Abrir correo",
  errors: {
    name: "Error: escriba su nombre",
    message: "Error: escriba un mensaje breve",
  },
  result: {
    title: "Compruebe su programa de correo",
    text: "Debería haberse abierto un correo. No sale hasta que usted lo envíe.",
    tooLong: "Su mensaje era demasiado largo para insertarlo. Cópielo desde aquí.",
    fallback: "¿No se ha abierto nada? Copie esto en cualquier correo:",
    messageLabel: "Asunto y mensaje",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Consulta sobre una web",
    name: "Nombre",
    organisation: "Entidad",
    topic: "Tema",
    deadline: "Fecha de lanzamiento",
    message: "Mensaje",
  },
};

export const notFound = {
  meta: {
    title: "Página no encontrada",
    description: "Esta dirección no existe en interfacelab.pro. Enlaces a los precios, la página de contratación, las guías y el contacto.",
  },
  title: "Esta página no existe",
  text: "Puede que la dirección sea antigua o contenga un error.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
