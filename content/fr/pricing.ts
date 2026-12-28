import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Prix d’un site web de recherche : dès 4 500 €",
  description: "Site de projet dès 4 500 €, Site d’institut dès 7 500 €, Plateforme dès 12 000 €, prix HT. Ce qui est compris, ce qui est en plus et quand payer.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Langues", project: "Une", institute: "Plusieurs", platform: "Plusieurs" },
  { label: "Identité visuelle", project: "Avec votre logo", institute: "Logo et charte graphique", platform: "Charte étendue et modèles" },
  { label: "Référencement", project: "De base", institute: "Étendu", platform: "Étendu" },
  { label: "Connexion, base de données ou autres systèmes", project: "Non compris", institute: "Non compris", platform: "À convenir" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "Combien coûte un site de projet ?",
    answer: [
      { type: "p", text: `Chez Interface Lab, un Site de projet coûte à partir de ${prices.project} HT. L’offre écrite fixe le prix pour le périmètre convenu. Si vous demandez une modification par la suite, nous la chiffrons avant de commencer.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Pourquoi pas un site à 700 € ?",
    answer: [
      { type: "p", text: "Si un modèle prêt à l’emploi convient à votre contenu, prenez-le. Un prix bas correspond en général à une mise en page toute faite, que vous remplissez vous-même." },
      { type: "p", text: "Notre prix comprend une conception propre à votre projet, des tests d’accessibilité manuels avec un rapport, une formation pour les personnes qui publient et une remise documentée par écrit. Vérifiez si le devis moins cher mentionne ces quatre points." },
    ],
  },
  {
    id: "university-system",
    question: "Pourquoi pas le système de notre université ?",
    answer: [
      { type: "p", text: "Utilisez-le s’il répond à vos besoins. Il coûte moins cher, et votre service informatique s’en occupe." },
      { type: "p", text: "Un site distinct se justifie lorsque plusieurs partenaires ont besoin d’une adresse neutre, lorsqu’une fonction nécessaire manque au système ou lorsque le site doit subsister après le départ d’un partenaire. Certaines universités n’autorisent les sites externes qu’à titre exceptionnel : renseignez-vous d’abord." },
    ],
  },
  {
    id: "yearly-cost",
    question: "Quels sont les coûts annuels ?",
    answer: [
      { type: "p", text: "L’hébergement, le nom de domaine, l’outil de gestion de contenu (CMS) et la maintenance. Voici un exemple pour un Site de projet ou un Site d’institut avec Sanity :" },
      {
        type: "table",
        caption: "Coûts annuels de fonctionnement, HT, aux prix des fournisseurs de décembre 2026",
        head: ["Poste", "Par an"],
        rows: [
          ["Hébergement standard en Allemagne et nom de domaine", "environ 105 €"],
          ["CMS : Sanity, formule gratuite", "0 $"],
          ["CMS : Sanity, formule payante, quatre comptes", "720 $"],
          ["Maintenance, Care", prices.careYear],
          ["Maintenance, Care Plus", `à partir de ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "Avec la formule gratuite de Sanity, toutes les personnes qui publient ont les droits d’administration. Pour les équipes plus grandes, nous conseillons donc la formule payante. D’autres systèmes et hébergeurs ont d’autres prix. L’offre indique les coûts pour votre site." },
      { type: "p", text: ["Notre guide fait le calcul sur trois ans : ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Conception et développement de sites web pour projets et instituts de recherche",
  title: "Offres et prix",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Site de projet",
        price: prices.project,
        text: "Pour un projet subventionné, avec actualités, événements et résultats.",
        limit: "Une langue. Votre logo existant.",
        action: { label: "Demander un Site de projet", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Site d’institut",
        price: prices.institute,
        text: "Pour un institut, un programme ou une fondation qui a besoin d’une identité visuelle et de plusieurs langues.",
        limit: "Logo et charte graphique compris.",
        action: { label: "Demander un Site d’institut", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Plateforme",
        price: prices.platform,
        text: "Le public se connecte, interroge des données ou dépose un dossier.",
        limit: "Nous chiffrons après un appel de cadrage.",
        action: { label: "Demander une Plateforme", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "Dans chaque offre",
    items: [
      "Conception pour téléphone et ordinateur",
      "Un outil de gestion de contenu (CMS) configuré pour votre équipe",
      "Rédaction, traduction et relecture",
      "Transfert du contenu de votre ancien site",
      "Réalisation selon les WCAG 2.2 AA",
      "Notre propre audit d’accessibilité, avec un rapport",
      "Mise en accessibilité de vos PDF existants",
      "Un formulaire de contact relié à votre messagerie",
      "Aucun traceur par défaut",
      "Un contact nommément désigné",
      "Formation, code, accès et mode d’emploi écrit",
      "Défauts corrigés sans frais, pendant au moins 30 jours",
    ],
    note: "Nous utilisons l’IA pour travailler plus vite. Notre équipe en pilote l’utilisation et relit chaque texte, et vous le validez. L’offre précise les langues, le nombre de pages que nous rédigeons et transférons, et le nombre de PDF que nous traitons.",
  },

  exclusions: {
    id: "exclusions",
    title: "Non compris",
    items: [
      "Photos, vidéos, images et polices payantes",
      "Langue des signes allemande et langage facile à lire et à comprendre",
      "Hébergement, nom de domaine et licences",
      "Textes et conseils juridiques",
      "Applications Android et iOS",
    ],
    note: "Vous en avez besoin ? Nous le chiffrons à part, ou nous vous disons quel type de spécialiste consulter.",
  },

  compare: {
    id: "compare",
    title: "Ce qui change",
    caption: "Différences entre Site de projet, Site d’institut et Plateforme",
    feature: "Caractéristique",
    columns: {
      project: { name: "Site de projet", price: `dès ${prices.project}` },
      institute: { name: "Site d’institut", price: `dès ${prices.institute}` },
      platform: { name: "Plateforme", price: `dès ${prices.platform}` },
    },
    rows: compareRows,
    note: "L’offre précise le nombre de types de page et de langues.",
  },

  payment: {
    id: "payment",
    title: "Quand payer",
    plans: [
      {
        title: "Organismes publics et projets subventionnés",
        steps: [
          { share: "40 %", when: "Conception acceptée" },
          { share: "40 %", when: "Développement accepté" },
          { share: "20 %", when: "Après la mise en ligne" },
        ],
      },
      {
        title: "Organisations privées",
        steps: [
          { share: "30 %", when: "À la commande" },
          { share: "40 %", when: "Conception validée" },
          { share: "30 %", when: "À la mise en ligne" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Paiement, défauts et résiliation", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Maintenance en option",
    /** Name in the structured data. */
    name: "Maintenance",
    plans: maintenancePlans,
    nights: "Aucun service la nuit ni le week-end.",
    /** {plan} becomes the name of the plan. */
    planFold: "Ce que comprend {plan}",
    unusedHours: "Heures non utilisées",
    fold: "Horaires, travaux supplémentaires et site sans formule",
    details: [
      `${officeHours} Les délais des deux formules sont des délais de réponse et d’intervention, non de réparation.`,
      "Toute modification hors du périmètre convenu ou des heures comprises fait d’abord l’objet d’un accord écrit. Vous recevez un relevé des heures.",
      "Vous payez l’hébergement, le nom de domaine et, le cas échéant, le CMS directement au fournisseur.",
      "Pour un projet subventionné, Care peut courir jusqu’à la fin du projet, dans la limite de 36 mois. Vérifiez si votre financeur accepte le paiement d’avance.",
      "Sans formule, votre service informatique peut installer les mises à jour à l’aide de notre mode d’emploi. Vous pouvez aussi nous les commander une par une, au tarif horaire.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Travaux supplémentaires",
    price: prices.hourly,
    unit: "par heure",
  },

  technicalReview: {
    id: "technical-review",
    title: "Analyse technique",
    price: prices.review,
    text: "Nous examinons la vitesse, la facilité d’utilisation, l’accessibilité et la technique de votre site. Il vous reste une liste écrite de modifications, classées par priorité.",
    limits: ["Montant déduit si vous commandez un projet dans les 90 jours.", "Elle ne remplace pas un audit indépendant."],
    action: { label: "Demander une analyse", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Autres questions", items: questions },

  closing: {
    title: "Quelle date figure dans votre plan de travail ?",
    action: links.contact,
    secondary: links.procurement,
  },
};
