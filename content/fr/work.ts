import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Notre méthode",
  description:
    project?.work.description ??
    "Comment Interface Lab prépare un site de recherche : sans mesure d’audience ni requête vers des tiers, et cinq questions réglées avant la conception.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Notre méthode",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Vous pouvez la vérifier sur ce site." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Quatre décisions prises ici",
    labels: { question: "Question", choice: "Choix", reason: "Raison" },
    items: [
      {
        question: "Comptons-nous les visites ?",
        choice: "Pas de mesure d’audience",
        reason: "Sans traceurs, pas de bandeau cookies. En contrepartie, nous ne voyons qu’un nombre approximatif de visites, pas ce que les gens font sur une page.",
      },
      {
        question: "D’où viennent les polices et les images ?",
        choice: "De notre propre adresse",
        reason: "Elles viennent d’interfacelab.pro, comme la page elle-même, et votre navigateur ne contacte que notre hébergeur. Il y a donc moins à expliquer à un délégué à la protection des données. Ouvrez les outils de développement de votre navigateur et vérifiez.",
      },
      {
        question: "Comment fonctionne le formulaire de contact ?",
        choice: "Par votre messagerie",
        reason: "Le formulaire rédige un e-mail que vous envoyez vous-même. C’est moins pratique qu’un formulaire ordinaire, mais aucune donnée saisie ne passe par notre site.",
      },
      {
        question: "Que peut archiver le service des achats ?",
        choice: "Une page qui s’imprime comme un document",
        reason: "Sur papier, la page Achats et RGPD garde ses questions, ses tableaux et sa date.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Les questions à régler tant que les changements coûtent peu",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Notre côté et le vôtre. Cinq questions sont réglées avant la première maquette.",
    items: [
      { title: "Qui valide ?", text: "Nous notons quel service décide de quoi. Dans les organismes de recherche, davantage de personnes peuvent dire non." },
      { title: "Qui publiera ?", text: "Le nombre de personnes qui publient et leur expérience déterminent le CMS qui convient." },
      { title: "Où les données peuvent-elles être stockées ?", text: "Un lecteur vidéo refusé au titre de la protection des données ne devrait jamais arriver jusqu’à la maquette." },
      { title: "Quand le site est-il achevé ?", text: "Les deux parties vérifient selon la même liste écrite." },
      { title: "Qui sera responsable dans cinq ans ?", text: "Quelqu’un paie le nom de domaine et installe les mises à jour. Nous voulons voir ce rôle inscrit dans le document de remise." },
    ],
  },

  closing: {
    title: "Voyez notre méthode à l’œuvre sur votre site",
    text: `Commencez par une analyse technique à ${prices.review} HT. Il vous reste une liste d’améliorations classées par priorité.`,
    action: { label: "Demander une analyse", href: "/contact?offer=technical-review#form" },
    secondary: { label: "En savoir plus sur l’analyse", href: "/pricing#technical-review" },
  },
};
