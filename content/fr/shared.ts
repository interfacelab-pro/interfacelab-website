import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), société à responsabilité limitée de droit estonien",
  registerNumber: "17448288",
  registerName: "Registre du commerce estonien",
  registeredOn: "2 mars 2026",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estonie",
  representative: "Faisal Qayyum",
  representativeRole: "Membre du directoire",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "4 500 €",
  institute: "7 500 €",
  platform: "12 000 €",
  review: "290 €",
  hourly: "85 €",
  careMonth: "99 €",
  careYear: "1 188 €",
  carePlusMonth: "500 €",
  carePlusYear: "6 000 €",
  vatNote: "Tous les prix s’entendent hors taxes (HT), TVA en sus le cas échéant.",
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
    unit: "par mois",
    perYear: `${prices.careYear} par an, facturés d’avance chaque année`,
    text: "Pour un site achevé.",
    changes: "3 heures de petites modifications par an",
    includes: [
      "Quatre séries de mises à jour planifiées par an, chacune suivie d’un test des pages principales",
      "Les correctifs de sécurité critiques qui concernent votre site",
      "Un contrôle automatique de la disponibilité du site",
      "Un export mensuel de votre contenu et un test de restauration par an",
      "Un court rapport écrit chaque année",
    ],
    terms: [
      { label: "Petites modifications", value: "3 heures par an" },
      { label: "Réponse aux demandes", value: "Sous 2 jours ouvrés" },
      { label: "Site indisponible", value: "Nous intervenons sous 1 jour ouvré" },
      { label: "Durée", value: "12 mois, sans reconduction automatique" },
      { label: "Préavis", value: "Aucun, le contrat prend fin à la date convenue" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "À partir de",
    price: prices.carePlusMonth,
    unit: "par mois",
    perYear: `À partir de ${prices.carePlusYear} par an`,
    text: "Pour un site qui évolue chaque mois.",
    changes: "4 heures de petites modifications par mois",
    includes: [
      "Tout le contenu de Care, avec des mises à jour mensuelles",
      "Une aide pour le contenu et l’ajout de petites fonctions, dans la limite des heures mensuelles",
      "Les changements de version majeure, dans la limite des heures mensuelles",
      "Un contrôle ponctuel de l’accessibilité chaque trimestre",
      "Un court rapport mensuel, un contact et une personne suppléante, nommément désignés",
    ],
    terms: [
      { label: "Petites modifications", value: "4 heures par mois, les heures non utilisées restent valables jusqu’à la fin du trimestre" },
      { label: "Réponse aux demandes", value: "Sous 1 jour ouvré" },
      { label: "Site indisponible", value: "Nous intervenons le même jour ouvré si vous nous prévenez avant 12 h, sinon le jour ouvré suivant" },
      { label: "Durée", value: "3 mois minimum, puis de mois en mois" },
      { label: "Préavis", value: "1 mois, pour la fin d’un mois" },
    ],
    /** Part of "Small changes" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "Valables jusqu’à la fin du trimestre",
  },
];

export const officeHours =
  "Nous travaillons du lundi au vendredi, de 9 h à 17 h (heure d’Europe centrale), sauf les jours fériés estoniens et les jours de fermeture annoncés à l’avance.";

export const maintenanceHours = `${officeHours} Les délais ci-dessus sont des délais de réponse et d’intervention, non de réparation. Aucun service n’est assuré la nuit ni le week-end.`;

export const links = {
  home: { label: "Accueil", href: "/" },
  pricing: { label: "Offres et prix", href: "/pricing" },
  services: { label: "Services", href: "/services" },
  procurement: { label: "Achats et RGPD", href: "/procurement" },
  /** "Work" again, once the page shows a project. */
  work: { label: "Notre méthode", href: "/work" },
  about: { label: "À propos", href: "/about" },
  contact: { label: "Contact", href: "/contact" },
  guides: { label: "Guides", href: "/guides" },
  legalNotice: { label: "Mentions légales", href: "/legal-notice" },
  privacy: { label: "Confidentialité", href: "/privacy" },
  accessibility: { label: "Accessibilité", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Principale",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, accueil",
  menu: "Menu",
};

export const footer = {
  groups: [
    {
      title: "Pages",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Informations légales", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} est la marque d’${company.legalName}. ${company.registerName}, n° ${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Ce site n’utilise ni cookies ni mesure d’audience.",
};

export const buttons = {
  seePrices: { label: "Voir les offres et les prix", href: "/pricing" },
  procurement: { label: "Achats et protection des données", href: "/procurement" },
  contact: { label: "Nous contacter", href: "/contact" },
  costGuide: { label: "Combien coûte le site web d’un projet de recherche", href: "/guides/research-project-website-cost" },
  print: "Imprimer ou enregistrer en PDF",
  emailPage: "Envoyer cette page par e-mail",
  copyLink: "Copier le lien",
  linkCopied: "Lien copié",
  copyAddress: "Copier l’adresse",
  addressCopied: "Adresse copiée",
  copyMessage: "Copier le message",
  messageCopied: "Message copié",
  copyFallback: "Appuyez sur Ctrl+C ou Cmd+C pour copier",
  linkToAnswer: "Lien vers cette réponse",
  openAll: "Ouvrir toutes les réponses",
  closeAll: "Fermer toutes les réponses",
  fullAnswer: "Réponse complète",
};

export const ui = {
  skipLink: "Aller au contenu",
  contents: "Sommaire",
  updated: "Mis à jour le",
  published: "Publié le",
  sources: "Sources",
  sourcesChecked: "Sources vérifiées le",
  breadcrumb: "Fil d’Ariane",
  otherGuides: "Autres guides",
  pendingLabel: "À confirmer",
  from: "À partir de",
  fromYou: "De votre part :",
  /** Label of the language button. */
  language: "Langue",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "Vous pouvez nous écrire en français. Nous répondons en anglais.",
  translationNote: "Ceci est une traduction. En cas de différence, la version anglaise de ce site prévaut. Pour votre projet, seul le contrat signé fait foi.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Vous préférez un formulaire ?",
  explanation: "Il ne nous transmet rien : il prépare un e-mail, que vous envoyez vous-même.",
  requiredHint: "Champs obligatoires, sauf mention « facultatif ».",
  optional: "(facultatif)",
  fields: {
    name: { label: "Votre nom", autocomplete: "name", required: true },
    organisation: { label: "Organisation ou projet", autocomplete: "organization", required: false },
    topic: {
      label: "De quoi s’agit-il ?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Je ne sais pas encore" },
        { value: "project-site", label: "Site de projet" },
        { value: "institute-site", label: "Site d’institut" },
        { value: "platform", label: "Plateforme" },
        { value: "app", label: "Application Android et iOS" },
        { value: "technical-review", label: "Analyse technique" },
      ],
    },
    deadline: {
      label: "Date de mise en ligne",
      hint: "Par exemple : mars 2027",
      required: false,
    },
    message: { label: "Message", hint: "Ce dont vous avez besoin et ce qui existe déjà", required: true },
  },
  submit: "Ouvrir l’e-mail",
  errors: {
    name: "Erreur : indiquez votre nom",
    message: "Erreur : écrivez un court message",
  },
  result: {
    title: "Vérifiez votre logiciel de messagerie",
    text: "Un e-mail devrait s’être ouvert. Il ne part que lorsque vous l’envoyez.",
    tooLong: "Votre message était trop long pour être inséré. Vous pouvez le copier ici.",
    fallback: "Rien ne s’est ouvert ? Copiez ces éléments dans un e-mail :",
    messageLabel: "Objet et message",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Demande de site web",
    name: "Nom",
    organisation: "Organisation",
    topic: "Sujet",
    deadline: "Date de mise en ligne",
    message: "Message",
  },
};

export const notFound = {
  meta: {
    title: "Page introuvable",
    description: "Cette adresse n’existe pas sur interfacelab.pro. Liens vers les prix, la page Achats et RGPD, les guides et le contact.",
  },
  title: "Cette page n’existe pas",
  text: "L’adresse est peut-être ancienne ou mal saisie.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
