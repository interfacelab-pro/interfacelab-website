import type { Link } from "./types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), an Estonian private limited company",
  registerNumber: "17448288",
  registerName: "Estonian commercial register",
  registeredOn: "2 March 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estonia",
  representative: "Faisal Qayyum",
  representativeRole: "Management board member",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "€4,500",
  institute: "€7,500",
  platform: "€12,000",
  review: "€290",
  hourly: "€85",
  careMonth: "€99",
  careYear: "€1,188",
  carePlusMonth: "€500",
  carePlusYear: "€6,000",
  vatNote: "All prices are net, plus VAT where it applies.",
};

/**
 * Maintenance plans, smaller one first. Used by /pricing and /procurement.
 * Both plans have the same fields, and `terms` has the same labels in the same order.
 */
export const maintenancePlans = [
  {
    id: "care",
    name: "Care",
    prefix: "",
    price: prices.careMonth,
    unit: "per month",
    perYear: `${prices.careYear} a year, billed yearly in advance`,
    text: "Keeps a finished website safe and online, with a few small changes.",
    includes: [
      "Four planned rounds of updates a year, each with a test of the main pages",
      "Critical security fixes that affect your site",
      "An automatic check that the site is online",
      "A monthly export of your content, and one restore test a year",
      "A short written report every year",
    ],
    terms: [
      { label: "Small changes", value: "3 hours a year" },
      { label: "Reply to requests", value: "Within 2 business days" },
      { label: "Website down", value: "We start within 1 business day" },
      { label: "Term", value: "12 months, no automatic renewal" },
      { label: "Notice", value: "None needed, it ends on the agreed date" },
    ],
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "From",
    price: prices.carePlusMonth,
    unit: "per month",
    perYear: `From ${prices.carePlusYear} a year`,
    text: "For a website that changes every month.",
    includes: [
      "Everything in Care, with updates every month",
      "Help with content and small new features within the monthly hours",
      "Major version upgrades within the monthly hours",
      "An accessibility spot check every quarter",
      "A short monthly report, a named contact and a named deputy",
    ],
    terms: [
      { label: "Small changes", value: "4 hours a month, unused hours last until the end of the quarter" },
      { label: "Reply to requests", value: "Within 1 business day" },
      { label: "Website down", value: "We start the same business day if you report it before 12:00, otherwise the next" },
      { label: "Term", value: "3 months minimum, then month to month" },
      { label: "Notice", value: "1 month to the end of a month" },
    ],
  },
];

export const maintenanceHours =
  "We work Monday to Friday, 9:00 to 17:00 Central European Time, except Estonian public holidays and closing days we announce in advance. The times above are reply and start times, not repair times. There is no service at night or on weekends.";

export const links = {
  home: { label: "Home", href: "/" },
  pricing: { label: "Offers & prices", href: "/pricing" },
  services: { label: "Services", href: "/services" },
  procurement: { label: "For procurement", href: "/procurement" },
  work: { label: "Work", href: "/work" },
  about: { label: "About", href: "/about" },
  contact: { label: "Contact", href: "/contact" },
  guides: { label: "Guides", href: "/guides" },
  legalNotice: { label: "Legal notice", href: "/legal-notice" },
  privacy: { label: "Privacy", href: "/privacy" },
  accessibility: { label: "Accessibility", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Main",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, home",
  menu: "Menu",
};

export const footer = {
  groups: [
    {
      title: "Pages",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Legal", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} is ${company.legalName}, ${company.registerName} no. ${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "No cookies and no analytics on this website.",
};

export const buttons = {
  seePrices: { label: "See offers and prices", href: "/pricing" },
  procurement: { label: "For procurement and data protection", href: "/procurement" },
  contact: { label: "Contact us", href: "/contact" },
  costGuide: { label: "What a research project website costs", href: "/guides/research-project-website-cost" },
  print: "Print or save as PDF",
  emailPage: "Email this page",
  copyLink: "Copy link",
  linkCopied: "Link copied",
  copyAddress: "Copy address",
  addressCopied: "Address copied",
  copyMessage: "Copy message",
  messageCopied: "Message copied",
  copyFallback: "Press Ctrl+C or Cmd+C to copy",
  linkToAnswer: "Link to this answer",
};

export const ui = {
  skipLink: "Skip to content",
  contents: "Contents",
  updated: "Updated",
  published: "Published",
  sources: "Sources",
  sourcesChecked: "Sources checked on",
  breadcrumb: "Breadcrumb",
  otherGuides: "Other guides",
  pendingLabel: "To be confirmed",
  from: "From",
  fromYou: "From you:",
  net: "net of VAT",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Prefer a form?",
  explanation: "This form sends nothing to us. It opens an email in your mail program, and you send it.",
  requiredHint: "All fields are required unless marked optional.",
  optional: "(optional)",
  fields: {
    name: { label: "Your name", autocomplete: "name", required: true },
    organisation: { label: "Organisation or project", autocomplete: "organization", required: false },
    topic: {
      label: "What is it about?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Not sure yet" },
        { value: "project-site", label: "Project site" },
        { value: "institute-site", label: "Institute site" },
        { value: "platform", label: "Platform" },
        { value: "technical-review", label: "Technical review" },
      ],
    },
    deadline: {
      label: "Launch date or deadline",
      hint: "For example: March 2027, or not fixed",
      required: false,
    },
    message: { label: "Message", hint: "What you need and what already exists", required: true },
  },
  submit: "Open email",
  errors: {
    name: "Error: enter your name",
    message: "Error: write a short message",
  },
  result: {
    title: "Check your mail program",
    text: "An email should have opened. It is not sent until you send it.",
    tooLong: "Your message was too long to insert. Copy it from here.",
    fallback: "Nothing opened? Copy these into any email:",
    messageLabel: "Subject and message",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Website enquiry",
    name: "Name",
    organisation: "Organisation",
    topic: "Topic",
    deadline: "Launch date",
    message: "Message",
  },
};

export const notFound = {
  meta: {
    title: "Page not found",
    description: "This address does not exist on interfacelab.pro. Links to prices, the procurement page, guides and contact.",
  },
  title: "This page does not exist",
  text: "The address may be old or mistyped.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
