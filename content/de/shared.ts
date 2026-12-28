import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), eine Gesellschaft mit beschränkter Haftung nach estnischem Recht",
  registerNumber: "17448288",
  registerName: "Estnisches Handelsregister",
  registeredOn: "2. März 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estland",
  representative: "Faisal Qayyum",
  representativeRole: "Mitglied des Vorstands",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the German pages. All net of VAT. */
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
  vatNote: "Alle Preise sind netto, zuzüglich Umsatzsteuer, soweit sie anfällt.",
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
    unit: "pro Monat",
    perYear: `${prices.careYear} pro Jahr, Abrechnung jährlich im Voraus`,
    text: "Für eine fertige Website.",
    changes: "3 Stunden für kleine Änderungen pro Jahr",
    includes: [
      "Vier geplante Update-Runden pro Jahr, jeweils mit einem Test der wichtigsten Seiten",
      "Kritische Sicherheitsupdates, die Ihre Website betreffen",
      "Automatische Kontrolle, ob die Website online ist",
      "Monatlicher Export Ihrer Inhalte und einmal im Jahr eine Test-Wiederherstellung",
      "Ein kurzer schriftlicher Bericht pro Jahr",
    ],
    terms: [
      { label: "Kleine Änderungen", value: "3 Stunden pro Jahr" },
      { label: "Antwort auf Anfragen", value: "Innerhalb von 2 Arbeitstagen" },
      { label: "Ausfall der Website", value: "Wir beginnen innerhalb von 1 Arbeitstag" },
      { label: "Laufzeit", value: "12 Monate, keine automatische Verlängerung" },
      { label: "Kündigung", value: "Nicht nötig, der Vertrag endet zum vereinbarten Datum" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "Ab",
    price: prices.carePlusMonth,
    unit: "pro Monat",
    perYear: `Ab ${prices.carePlusYear} pro Jahr`,
    text: "Für eine Website, die sich jeden Monat ändert.",
    changes: "4 Stunden für kleine Änderungen pro Monat",
    includes: [
      "Alles aus Care, mit Updates jeden Monat",
      "Hilfe bei Inhalten und kleinen neuen Funktionen innerhalb der Monatsstunden",
      "Wechsel auf neue Hauptversionen innerhalb der Monatsstunden",
      "Eine Stichprobe zur Barrierefreiheit pro Quartal",
      "Ein kurzer Monatsbericht, eine feste Ansprechperson und eine feste Vertretung",
    ],
    terms: [
      { label: "Kleine Änderungen", value: "4 Stunden pro Monat, nicht genutzte Stunden gelten bis zum Quartalsende" },
      { label: "Antwort auf Anfragen", value: "Innerhalb von 1 Arbeitstag" },
      { label: "Ausfall der Website", value: "Wir beginnen am selben Arbeitstag, wenn Sie den Ausfall vor 12:00 Uhr melden, sonst am nächsten" },
      { label: "Laufzeit", value: "Mindestens 3 Monate, danach monatsweise" },
      { label: "Kündigung", value: "1 Monat zum Monatsende" },
    ],
    /** Part of "Kleine Änderungen" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "Gültig bis zum Quartalsende",
  },
];

export const officeHours =
  "Wir arbeiten Montag bis Freitag von 9:00 bis 17:00 Uhr mitteleuropäischer Zeit, außer an estnischen Feiertagen und an Schließtagen, die wir vorher ankündigen.";

export const maintenanceHours = `${officeHours} Die genannten Zeiten gelten für unsere Antwort und den Arbeitsbeginn, nicht für die Behebung des Problems. Nachts und am Wochenende gibt es keinen Service.`;

export const links = {
  home: { label: "Startseite", href: "/" },
  pricing: { label: "Angebote und Preise", href: "/pricing" },
  services: { label: "Leistungen", href: "/services" },
  procurement: { label: "Für die Beschaffung", href: "/procurement" },
  /** The name of the page while it shows no project. */
  work: { label: "Arbeitsweise", href: "/work" },
  about: { label: "Über uns", href: "/about" },
  contact: { label: "Kontakt", href: "/contact" },
  guides: { label: "Leitfäden", href: "/guides" },
  legalNotice: { label: "Impressum", href: "/legal-notice" },
  privacy: { label: "Datenschutz", href: "/privacy" },
  accessibility: { label: "Barrierefreiheit", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Hauptmenü",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, Startseite",
  menu: "Menü",
};

export const footer = {
  groups: [
    {
      title: "Seiten",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Rechtliches", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} ist die ${company.legalName}. ${company.registerName}, Nr.\u00a0${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Keine Cookies und keine Webanalyse auf dieser Website.",
};

export const buttons = {
  seePrices: { label: "Angebote und Preise ansehen", href: "/pricing" },
  procurement: { label: "Für Beschaffung und Datenschutz", href: "/procurement" },
  contact: { label: "Kontakt aufnehmen", href: "/contact" },
  costGuide: { label: "Was die Website eines Forschungsprojekts kostet", href: "/guides/research-project-website-cost" },
  print: "Drucken oder als PDF speichern",
  emailPage: "Seite per E-Mail senden",
  copyLink: "Link kopieren",
  linkCopied: "Link kopiert",
  copyAddress: "Adresse kopieren",
  addressCopied: "Adresse kopiert",
  copyMessage: "Nachricht kopieren",
  messageCopied: "Nachricht kopiert",
  copyFallback: "Zum Kopieren Strg+C oder Cmd+C drücken",
  linkToAnswer: "Link zu dieser Antwort",
  openAll: "Alle Antworten öffnen",
  closeAll: "Alle Antworten schließen",
  fullAnswer: "Ganze Antwort",
};

export const ui = {
  skipLink: "Zum Inhalt springen",
  contents: "Inhalt",
  updated: "Aktualisiert am",
  published: "Veröffentlicht am",
  sources: "Quellen",
  sourcesChecked: "Quellen geprüft am",
  breadcrumb: "Navigationspfad",
  otherGuides: "Weitere Leitfäden",
  pendingLabel: "Noch zu bestätigen",
  from: "Ab",
  fromYou: "Von Ihnen:",
  /** Label of the language button. */
  language: "Sprache",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "Sie können uns auf Deutsch schreiben. Wir antworten auf Englisch.",
  translationNote: "Dies ist eine Übersetzung. Verbindlich ist die englische Fassung.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Lieber ein Formular?",
  explanation: "Es sendet nichts an uns. Es öffnet eine E-Mail, und Sie senden sie ab.",
  requiredHint: "Felder ohne „(optional)“ sind Pflichtfelder.",
  optional: "(optional)",
  fields: {
    name: { label: "Ihr Name", autocomplete: "name", required: true },
    organisation: { label: "Einrichtung oder Projekt", autocomplete: "organization", required: false },
    topic: {
      label: "Worum geht es?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Noch offen" },
        { value: "project-site", label: "Projektwebsite" },
        { value: "institute-site", label: "Institutswebsite" },
        { value: "platform", label: "Plattform" },
        { value: "app", label: "App für Android und iOS" },
        { value: "technical-review", label: "Technische Prüfung" },
      ],
    },
    deadline: {
      label: "Starttermin",
      hint: "Zum Beispiel: März 2027",
      required: false,
    },
    message: { label: "Nachricht", hint: "Was Sie brauchen und was es schon gibt", required: true },
  },
  submit: "E-Mail öffnen",
  errors: {
    name: "Fehler: Bitte geben Sie Ihren Namen ein",
    message: "Fehler: Bitte schreiben Sie eine kurze Nachricht",
  },
  result: {
    title: "Sehen Sie in Ihrem E-Mail-Programm nach",
    text: "Dort sollte sich eine E-Mail geöffnet haben. Sie ist erst gesendet, wenn Sie sie absenden.",
    tooLong: "Ihre Nachricht war zu lang zum Einfügen. Kopieren Sie sie von hier.",
    fallback: "Hat sich nichts geöffnet? Kopieren Sie diese Angaben in eine E-Mail:",
    messageLabel: "Betreff und Nachricht",
  },
  /** Subject: "Website-Anfrage: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Website-Anfrage",
    name: "Name",
    organisation: "Einrichtung",
    topic: "Thema",
    deadline: "Starttermin",
    message: "Nachricht",
  },
};

export const notFound = {
  meta: {
    title: "Seite nicht gefunden",
    description: "Diese Adresse gibt es auf interfacelab.pro nicht. Links zu Preisen, zur Seite für die Beschaffung, zu Leitfäden und Kontakt.",
  },
  title: "Diese Seite gibt es nicht",
  text: "Die Adresse ist vielleicht veraltet oder enthält einen Tippfehler.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
