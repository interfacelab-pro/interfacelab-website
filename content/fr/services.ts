import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Création et maintenance de sites web pour la recherche",
  description: "Nos services pour projets et instituts de recherche : conception, développement, tests d’accessibilité, maintenance et migration d’un site existant.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration";
  title: string;
  text: string;
  /** A condition that must stay visible. */
  limit?: string;
  receive: string;
  link?: Link;
  /** Folded. */
  details: RichText;
  need: string;
};

const items: Service[] = [
  {
    id: "design",
    title: "Conception",
    text: "Huit partenaires envoient huit logos et un dossier de textes. Nous mettons de l’ordre, puis nous concevons chaque type de page.",
    receive: "la structure des pages et les maquettes validées.",
    details: "Nous déterminons d’abord qui consulte le site et ce que ces personnes y cherchent. Les maquettes couvrent le téléphone et l’ordinateur. À partir de l’offre Site d’institut, vous recevez aussi un logo et une charte graphique.",
    need: "une personne qui réunit toutes les remarques et décide.",
  },
  {
    id: "build",
    title: "Développement",
    text: "Votre équipe doit pouvoir publier une actualité sans appeler un développeur. Nous utilisons Next.js et un outil de gestion de contenu (CMS) adapté à votre équipe.",
    receive: "le site, son code, un mode d’emploi et une formation.",
    details: "Le CMS peut être Sanity, un autre produit ou un outil créé pour vous. Il comporte des champs pour les actualités, les personnes, les événements et les publications. La mise en page reste intacte même si beaucoup de personnes y travaillent.",
    need: "des textes ou des notes, des images et une personne de la future équipe éditoriale, qui essaie le CMS assez tôt.",
  },
  {
    id: "accessibility",
    title: "Accessibilité",
    text: "Une déclaration d’accessibilité doit reposer sur des faits. Nous testons les pages terminées : au clavier, avec un lecteur d’écran et avec un outil automatique.",
    receive: "un rapport daté, avec la méthode et les points ouverts.",
    details: [
      "Les faits, c’est ce qui a été testé, quand, et ce qui reste ouvert. Nous vérifions aussi les contrastes et la structure plus tôt, dès la conception. ",
      { label: "Comment nous testons l’accessibilité", href: "/procurement#accessibility" },
    ],
    need: "les règles applicables à votre organisation, confirmées par votre service juridique.",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    text: "La subvention prend fin, mais le site reste en ligne. Nous installons les mises à jour, surveillons le site et faisons de petites modifications.",
    receive: "une formule de maintenance ou des interventions à l’heure.",
    link: { label: "Prix de la maintenance", href: "/pricing#maintenance" },
    details: "Si votre service informatique peut s’en charger, confiez-lui cette tâche.",
    need: "le nom de la personne qui répondra du site après le projet.",
  },
  {
    id: "migration",
    title: "Migration",
    text: "Plus personne n’assure le suivi de l’ancien système, ou plus personne n’a le mot de passe. Nous transférons les pages convenues et redirigeons leurs anciens liens.",
    limit: "Comprise dans les trois offres.",
    receive: "un inventaire des pages, le contenu transféré et les redirections.",
    details: [
      "Nous dressons la liste des pages existantes et convenons avec vous de celles à conserver. Si vous gérez l’ancienne adresse, les liens vers les pages transférées mènent aux nouvelles. L’offre précise combien de pages nous transférons. ",
      { label: "Ce que comprend chaque offre", href: "/pricing#included" },
    ],
    need: "un accès à l’ancien site ou à son hébergement, et une décision sur ce qui peut être supprimé. Sans accès, nous cherchons d’abord une autre solution.",
  },
];

export const services = {
  meta,
  title: "Ce que nous faisons pour les projets et les instituts",
  lead: "Chaque service se termine par un résultat qui vous reste.",
  labels: { receive: "Vous recevez :", need: "Il nous faut de votre part :", fold: "Détails et votre part" },
  items,
  closing: { title: "Voir ce que cela coûte", action: buttons.seePrices },
};
