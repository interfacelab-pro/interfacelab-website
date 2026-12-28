import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), een besloten vennootschap naar Ests recht",
  registerNumber: "17448288",
  registerName: "Ests handelsregister",
  registeredOn: "2 maart 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estland",
  representative: "Faisal Qayyum",
  representativeRole: "Bestuurder",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "€\u00a04.500",
  institute: "€\u00a07.500",
  platform: "€\u00a012.000",
  review: "€\u00a0290",
  hourly: "€\u00a085",
  careMonth: "€\u00a099",
  careYear: "€\u00a01.188",
  carePlusMonth: "€\u00a0500",
  carePlusYear: "€\u00a06.000",
  vatNote: "Alle prijzen zijn exclusief btw. Waar btw van toepassing is, komt die erbij.",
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
    unit: "per maand",
    perYear: `${prices.careYear} per jaar, jaarlijks vooraf gefactureerd`,
    text: "Voor een website die af is.",
    changes: "3 uur kleine wijzigingen per jaar",
    includes: [
      "Vier geplande updaterondes per jaar, elk met een test van de belangrijkste pagina’s",
      "Kritieke beveiligingsupdates die voor uw website van belang zijn",
      "Een automatische controle of de website online is",
      "Een maandelijkse export van uw content en één hersteltest per jaar",
      "Elk jaar een kort schriftelijk verslag",
    ],
    terms: [
      { label: "Kleine wijzigingen", value: "3 uur per jaar" },
      { label: "Antwoord op verzoeken", value: "Binnen 2 werkdagen" },
      { label: "Website onbereikbaar", value: "We beginnen binnen 1 werkdag" },
      { label: "Looptijd", value: "12 maanden, geen automatische verlenging" },
      { label: "Opzegging", value: "Niet nodig, het contract eindigt op de afgesproken datum" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "Vanaf",
    price: prices.carePlusMonth,
    unit: "per maand",
    perYear: `Vanaf ${prices.carePlusYear} per jaar`,
    text: "Voor een website die elke maand verandert.",
    changes: "4 uur kleine wijzigingen per maand",
    includes: [
      "Alles uit Care, met elke maand updates",
      "Hulp bij content en kleine nieuwe functies, binnen de maandelijkse uren",
      "Overstap naar nieuwe hoofdversies, binnen de maandelijkse uren",
      "Elk kwartaal een steekproef op toegankelijkheid",
      "Een kort maandverslag, een vaste contactpersoon en een vaste vervanger",
    ],
    terms: [
      { label: "Kleine wijzigingen", value: "4 uur per maand, ongebruikte uren blijven geldig tot het einde van het kwartaal" },
      { label: "Antwoord op verzoeken", value: "Binnen 1 werkdag" },
      { label: "Website onbereikbaar", value: "We beginnen dezelfde werkdag als u het vóór 12.00 uur meldt, anders de volgende" },
      { label: "Looptijd", value: "Minimaal 3 maanden, daarna per maand" },
      { label: "Opzegging", value: "1 maand, tegen het einde van een maand" },
    ],
    /** Part of "Small changes" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "blijven geldig tot het einde van het kwartaal",
  },
];

export const officeHours =
  "We werken van maandag tot en met vrijdag, van 9.00 tot 17.00 uur Midden-Europese tijd, behalve op officiële Estse feestdagen en op sluitingsdagen die we vooraf aankondigen.";

export const maintenanceHours = `${officeHours} De tijden hierboven zijn antwoord- en starttijden, geen hersteltijden. ’s Nachts en in het weekend is er geen service.`;

export const links = {
  home: { label: "Home", href: "/" },
  pricing: { label: "Aanbod en prijzen", href: "/pricing" },
  services: { label: "Diensten", href: "/services" },
  procurement: { label: "Voor inkoop", href: "/procurement" },
  /** "Work" again, once the page shows a project. */
  work: { label: "Werkwijze", href: "/work" },
  about: { label: "Over ons", href: "/about" },
  contact: { label: "Contact", href: "/contact" },
  guides: { label: "Gidsen", href: "/guides" },
  legalNotice: { label: "Colofon", href: "/legal-notice" },
  privacy: { label: "Privacy", href: "/privacy" },
  accessibility: { label: "Toegankelijkheid", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Hoofdmenu",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, home",
  menu: "Menu",
};

export const footer = {
  groups: [
    {
      title: "Pagina’s",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Juridisch", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} is ${company.legalName}, ${company.registerName} nr. ${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Geen cookies en geen analysetools op deze website.",
};

export const buttons = {
  seePrices: { label: "Bekijk aanbod en prijzen", href: "/pricing" },
  procurement: { label: "Voor inkoop en gegevensbescherming", href: "/procurement" },
  contact: { label: "Neem contact op", href: "/contact" },
  costGuide: { label: "Wat een website voor een onderzoeksproject kost", href: "/guides/research-project-website-cost" },
  print: "Afdrukken of opslaan als pdf",
  emailPage: "Pagina mailen",
  copyLink: "Link kopiëren",
  linkCopied: "Link gekopieerd",
  copyAddress: "Adres kopiëren",
  addressCopied: "Adres gekopieerd",
  copyMessage: "Bericht kopiëren",
  messageCopied: "Bericht gekopieerd",
  copyFallback: "Druk op Ctrl+C of Cmd+C om te kopiëren",
  linkToAnswer: "Link naar dit antwoord",
  openAll: "Alle antwoorden openen",
  closeAll: "Alle antwoorden sluiten",
  fullAnswer: "Volledig antwoord",
};

export const ui = {
  skipLink: "Naar de inhoud",
  contents: "Inhoud",
  updated: "Bijgewerkt op",
  published: "Gepubliceerd op",
  sources: "Bronnen",
  sourcesChecked: "Bronnen gecontroleerd op",
  breadcrumb: "Kruimelpad",
  otherGuides: "Andere gidsen",
  pendingLabel: "Nog te bevestigen",
  from: "Vanaf",
  fromYou: "Van u:",
  /** Label of the language button. */
  language: "Taal",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "U kunt ons in het Nederlands schrijven. We antwoorden in het Engels.",
  translationNote: "Dit is een vertaling. De Engelse versie is bindend.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Liever een formulier?",
  explanation: "Het stuurt niets naar ons. Het opent een e-mail, en die verstuurt u zelf.",
  requiredHint: "Verplicht, tenzij er “optioneel” bij staat.",
  optional: "(optioneel)",
  fields: {
    name: { label: "Uw naam", autocomplete: "name", required: true },
    organisation: { label: "Organisatie of project", autocomplete: "organization", required: false },
    topic: {
      label: "Waar gaat het over?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Weet ik nog niet" },
        { value: "project-site", label: "Projectwebsite" },
        { value: "institute-site", label: "Instituutswebsite" },
        { value: "platform", label: "Platform" },
        { value: "app", label: "App voor Android en iOS" },
        { value: "technical-review", label: "Technische beoordeling" },
      ],
    },
    deadline: {
      label: "Lanceringsdatum",
      hint: "Bijvoorbeeld: maart 2027",
      required: false,
    },
    message: { label: "Bericht", hint: "Wat u nodig hebt en wat er al is", required: true },
  },
  submit: "E-mail openen",
  errors: {
    name: "Fout: vul uw naam in",
    message: "Fout: schrijf een kort bericht",
  },
  result: {
    title: "Kijk in uw mailprogramma",
    text: "Als het goed is, is er een e-mail geopend. Die is pas verstuurd als u dat zelf doet.",
    tooLong: "Uw bericht was te lang om in te voegen. Kopieer het hier.",
    fallback: "Niets geopend? Kopieer dit naar een e-mail:",
    messageLabel: "Onderwerp en bericht",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Aanvraag website",
    name: "Naam",
    organisation: "Organisatie",
    topic: "Onderwerp",
    deadline: "Lanceringsdatum",
    message: "Bericht",
  },
};

export const notFound = {
  meta: {
    title: "Pagina niet gevonden",
    description: "Dit adres bestaat niet op interfacelab.pro. Links naar prijzen, de pagina voor inkoop, gidsen en contact.",
  },
  title: "Deze pagina bestaat niet",
  text: "Het adres is misschien oud of verkeerd getypt.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
