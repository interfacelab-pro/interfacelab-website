import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Sites web pour projets de recherche | Interface Lab",
  description: `Sites web pour projets et instituts de recherche, dès ${prices.project} HT. Hébergement, données et accessibilité : une page répond au service des achats.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Des sites web pour la recherche sur fonds publics",
    lead: "Interface Lab conçoit et réalise des sites pour les projets et les instituts, et répond aux questions des services chargés des achats et de la protection des données.",
    price: `À partir de ${prices.project} HT`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Six documents d’Interface Lab : offre, contrat RGPD, développement, rapport hebdomadaire, rapport d’accessibilité et mode d’emploi.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "Vous avez une date de mise en ligne, et trois services peuvent la bloquer.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Chaque feuille est une page de ce site. La plus longue, en bleu, répond à vos trois services.",
    items: [
      {
        office: "Achats",
        question: "À qui achetons-nous ?",
        href: "/procurement#supplier",
        answer: "À une société estonienne, à un prix ferme fixé par écrit.",
      },
      {
        office: "Protection des données",
        question: "Où vont les données ?",
        href: "/procurement#data-protection",
        answer: "Chez l’hébergeur et dans le CMS choisis avec vous. L’offre précise le lieu. Pour l’assistance par IA, des textes sont transmis à Anthropic, une société américaine.",
      },
      {
        office: "Accessibilité",
        question: "Qui la teste ?",
        href: "/procurement#accessibility",
        answer: "Nous, à la main et avec un outil. Vous recevez le rapport.",
      },
    ],
    close: { label: "Ouvrir la page Achats et RGPD", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Trois offres, trois prix de départ",
    items: [
      { name: "Site de projet", price: prices.project, text: "Un site que votre équipe peut modifier.", href: "/pricing#project-site" },
      { name: "Site d’institut", price: prices.institute, text: "S’y ajoutent une identité visuelle et d’autres langues.", href: "/pricing#institute-site" },
      { name: "Plateforme", price: prices.platform, text: "S’y ajoute un espace de connexion ou une base de données.", href: "/pricing#platform" },
    ],
    note: "Tous les prix sont hors taxes. Nous pouvons ajouter une application Android et iOS, avec un devis séparé.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Cinq étapes, et votre part dans chacune",
    steps: [
      { title: "Appel", fromYou: "La date de mise en ligne et qui valide", text: "30 minutes, sans frais." },
      { title: "Offre", fromYou: "Une personne qui décide", text: "un prix ferme, le périmètre et les critères d’acceptation, par écrit." },
      { title: "Conception", fromYou: "Une seule série de remarques", text: "chaque type de page, pour téléphone et ordinateur. Merci de réunir d’abord les remarques de tous les partenaires." },
      { title: "Développement", fromYou: "Des textes ou des notes, et des images", text: "sur un site de prévisualisation privé, avec un court rapport chaque semaine." },
      { title: "Mise en ligne", fromYou: "Une dernière vérification", text: "vous vérifiez le site selon les critères convenus et l’acceptez. Nous vous remettons le code, les accès et le mode d’emploi." },
    ],
    fold: "Ce que nous faisons à chaque étape",
    note: "Chaque offre contient un calendrier. Il dépend de vos contenus et de vos validations.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Quatre documents qui vous restent",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Offre", text: "Avant la commande : prix ferme et périmètre" },
      { id: "weekly-report", title: "Rapport hebdomadaire", text: "Chaque semaine : ce qui est fait, ce qui suit" },
      { id: "accessibility-report", title: "Rapport d’accessibilité", text: "À la mise en ligne, avec les points ouverts" },
      { id: "instructions", title: "Mode d’emploi", text: "À la mise en ligne, pour gérer le site sans nous" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "Le code vous appartient après le dernier paiement. L’hébergement et le nom de domaine sont à votre nom.",
    link: { label: "Et si Interface Lab cesse son activité ?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "Quand le site doit-\u2060il être en ligne ?",
    action: buttons.contact,
  },
};
