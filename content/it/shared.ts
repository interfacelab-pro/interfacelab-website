import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), società a responsabilità limitata di diritto estone",
  registerNumber: "17448288",
  registerName: "Registro delle imprese estone",
  registeredOn: "2 marzo 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estonia",
  representative: "Faisal Qayyum",
  representativeRole: "Membro del consiglio di gestione",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "4.500\u00a0€",
  institute: "7.500\u00a0€",
  platform: "12.000\u00a0€",
  review: "290\u00a0€",
  hourly: "85\u00a0€",
  careMonth: "99\u00a0€",
  careYear: "1.188\u00a0€",
  carePlusMonth: "500\u00a0€",
  carePlusYear: "6.000\u00a0€",
  vatNote: "Tutti i prezzi sono netti, più IVA se dovuta.",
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
    unit: "al mese",
    perYear: `${prices.careYear} all’anno, fatturati ogni anno in anticipo`,
    text: "Per un sito già completo.",
    changes: "3 ore di piccole modifiche all’anno",
    includes: [
      "Quattro cicli di aggiornamenti programmati all’anno, ciascuno con una prova delle pagine principali",
      "Correzioni di sicurezza critiche che riguardano il vostro sito",
      "Un controllo automatico della raggiungibilità del sito",
      "Un’esportazione mensile dei contenuti e una prova di ripristino all’anno",
      "Un breve rapporto scritto ogni anno",
    ],
    terms: [
      { label: "Piccole modifiche", value: "3 ore all’anno" },
      { label: "Risposta alle richieste", value: "Entro 2 giorni lavorativi" },
      { label: "Sito non raggiungibile", value: "Iniziamo a lavorarci entro 1 giorno lavorativo" },
      { label: "Durata", value: "12 mesi, senza rinnovo automatico" },
      { label: "Disdetta", value: "Non necessaria, il piano termina alla data concordata" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "Da",
    price: prices.carePlusMonth,
    unit: "al mese",
    perYear: `Da ${prices.carePlusYear} all’anno`,
    text: "Per un sito che cambia ogni mese.",
    changes: "4 ore di piccole modifiche al mese",
    includes: [
      "Tutto ciò che comprende Care, con aggiornamenti ogni mese",
      "Aiuto con i contenuti e piccole funzioni nuove, entro le ore mensili",
      "Passaggio a nuove versioni principali, entro le ore mensili",
      "Un controllo a campione dell’accessibilità ogni trimestre",
      "Un breve rapporto mensile, un referente e un sostituto indicati per nome",
    ],
    terms: [
      { label: "Piccole modifiche", value: "4 ore al mese, le ore non usate valgono fino alla fine del trimestre" },
      { label: "Risposta alle richieste", value: "Entro 1 giorno lavorativo" },
      { label: "Sito non raggiungibile", value: "Iniziamo a lavorarci lo stesso giorno lavorativo se ci avvisate prima delle 12:00, altrimenti il successivo" },
      { label: "Durata", value: "Minimo 3 mesi, poi di mese in mese" },
      { label: "Disdetta", value: "Preavviso di 1 mese, con effetto a fine mese" },
    ],
    /** Part of "Small changes" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "valide fino alla fine del trimestre",
  },
];

export const officeHours =
  "Lavoriamo dal lunedì al venerdì, dalle 9:00 alle 17:00 (ora dell’Europa centrale), esclusi i giorni festivi in Estonia e i giorni di chiusura che annunciamo in anticipo.";

export const maintenanceHours = `${officeHours} I tempi indicati sopra sono tempi di risposta e di inizio lavori, non di riparazione. Non c’è servizio di notte né nel fine settimana.`;

export const links = {
  home: { label: "Pagina iniziale", href: "/" },
  pricing: { label: "Offerte e prezzi", href: "/pricing" },
  services: { label: "Servizi", href: "/services" },
  procurement: { label: "Per uffici acquisti", href: "/procurement" },
  /** "Work" again, once the page shows a project. */
  work: { label: "Come lavoriamo", href: "/work" },
  about: { label: "Chi siamo", href: "/about" },
  contact: { label: "Contatti", href: "/contact" },
  guides: { label: "Guide", href: "/guides" },
  legalNotice: { label: "Note legali", href: "/legal-notice" },
  privacy: { label: "Privacy", href: "/privacy" },
  accessibility: { label: "Accessibilità", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Principale",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, pagina iniziale",
  menu: "Menu",
};

export const footer = {
  groups: [
    {
      title: "Pagine",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Informazioni legali", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} è ${company.legalName}, ${company.registerName}, n.\u00a0${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Questo sito non usa cookie né strumenti di analisi.",
};

export const buttons = {
  seePrices: { label: "Offerte e prezzi", href: "/pricing" },
  procurement: { label: "Per uffici acquisti e protezione dati", href: "/procurement" },
  contact: { label: "Contattateci", href: "/contact" },
  costGuide: { label: "Quanto costa il sito di un progetto di ricerca", href: "/guides/research-project-website-cost" },
  print: "Stampa o salva come PDF",
  emailPage: "Invia questa pagina per email",
  copyLink: "Copia link",
  linkCopied: "Link copiato",
  copyAddress: "Copia indirizzo",
  addressCopied: "Indirizzo copiato",
  copyMessage: "Copia messaggio",
  messageCopied: "Messaggio copiato",
  copyFallback: "Premete Ctrl+C o Cmd+C per copiare",
  linkToAnswer: "Link a questa risposta",
  openAll: "Apri tutte le risposte",
  closeAll: "Chiudi tutte le risposte",
  fullAnswer: "Risposta completa",
};

export const ui = {
  skipLink: "Vai al contenuto",
  contents: "Indice",
  updated: "Aggiornato il",
  published: "Pubblicato il",
  sources: "Fonti",
  sourcesChecked: "Fonti verificate il",
  breadcrumb: "Percorso di navigazione",
  otherGuides: "Altre guide",
  pendingLabel: "Da confermare",
  from: "Da",
  fromYou: "Da parte vostra:",
  /** Label of the language button. */
  language: "Lingua",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "Potete scriverci in italiano. Rispondiamo in inglese.",
  translationNote: "Questa è una traduzione. Fa fede la versione inglese.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Preferite un modulo?",
  explanation: "Non ci trasmette nulla. Apre un’email, che poi inviate voi.",
  requiredHint: "I campi sono obbligatori, salvo quelli indicati come facoltativi.",
  optional: "(facoltativo)",
  fields: {
    name: { label: "Il vostro nome", autocomplete: "name", required: true },
    organisation: { label: "Organizzazione o progetto", autocomplete: "organization", required: false },
    topic: {
      label: "Di che cosa si tratta?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Ancora da definire" },
        { value: "project-site", label: "Sito di progetto" },
        { value: "institute-site", label: "Sito di istituto" },
        { value: "platform", label: "Piattaforma" },
        { value: "app", label: "App per Android e iOS" },
        { value: "technical-review", label: "Analisi tecnica" },
      ],
    },
    deadline: {
      label: "Data di messa online",
      hint: "Per esempio: marzo 2027",
      required: false,
    },
    message: { label: "Messaggio", hint: "Che cosa vi serve e che cosa esiste già", required: true },
  },
  submit: "Apri l’email",
  errors: {
    name: "Errore: inserite il vostro nome",
    message: "Errore: scrivete un breve messaggio",
  },
  result: {
    title: "Controllate il programma di posta",
    text: "Dovrebbe essersi aperta un’email. Non parte finché non la inviate.",
    tooLong: "Il messaggio era troppo lungo per essere inserito. Copiatelo da qui.",
    fallback: "Non si è aperto nulla? Copiate questi testi in un’email:",
    messageLabel: "Oggetto e messaggio",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Richiesta per un sito web",
    name: "Nome",
    organisation: "Organizzazione",
    topic: "Argomento",
    deadline: "Data di messa online",
    message: "Messaggio",
  },
};

export const notFound = {
  meta: {
    title: "Pagina non trovata",
    description: "Questo indirizzo non esiste su interfacelab.pro. Link a prezzi, pagina per l’ufficio acquisti, guide e contatti.",
  },
  title: "Questa pagina non esiste",
  text: "L’indirizzo potrebbe essere vecchio o contenere un errore.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
