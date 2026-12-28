import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Site web Horizon Europe : règles et points à vérifier",
    description: "Ce que la convention de subvention exige sur le site d’un projet Horizon Europe : emblème, mention, clause, et que décider avant la fin de la subvention.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "Que doit contenir le site web d’un projet Horizon Europe ?",
  shortAnswer: "L’emblème de l’UE avec la mention de financement, et la clause de non-responsabilité de l’article 17.3 de votre convention de subvention. Aucune règle générale n’impose à chaque projet d’avoir son propre site, mais votre plan de travail peut en prévoir un. Il est alors obligatoire.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Un site de projet est-il obligatoire ?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Ouvrez l’annexe 1 de votre convention de subvention et cherchez « website » ou « site web ». Si le site figure parmi les livrables, la date et le contenu qui y sont inscrits s’appliquent à vous." },
      ],
    },
    {
      id: "must-show",
      title: "Que doit afficher le site ?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Règles de visibilité pour le site web",
          head: ["Élément", "Règle"],
          rows: [
            ["Emblème de l’UE", "Au moins aussi visible que les autres logos. Ne le modifiez pas et ne le combinez pas avec un autre logo."],
            ["Taille", "Au moins 1 cm de haut, selon les lignes directrices relatives à l’emblème"],
            ["Mention de financement", "À côté de l’emblème, en toutes lettres"],
            ["Clause de non-responsabilité", "Le texte de l’article 17.3, avec le nom de l’autorité qui octroie votre subvention"],
            ["Autres logos de l’UE", "Seul l’emblème peut signaler le soutien de l’UE. Certains programmes et certaines entreprises communes exigent aussi leur propre logo."],
          ],
        },
        { type: "p", text: "Nous conseillons le pied de page de chaque page, car beaucoup de gens ne voient jamais la page d’accueil. Si ces règles ne sont pas respectées, la subvention peut être réduite." },
      ],
    },
    {
      id: "content",
      title: "Que faut-il y mettre ?",
      body: [
        { type: "p", text: "La convention de subvention demande des informations qui touchent plusieurs publics, dont le grand public. Elle ne dresse pas de liste de pages. Voici ce que nous prévoirions pour un petit site :" },
        {
          type: "list",
          items: [
            "L’objectif du projet en langage clair, en trois phrases",
            "Les partenaires, avec des liens",
            "Les résultats et les publications, avec un lien vers l’archive ouverte ou l’entrepôt où ils sont déposés",
            "Les actualités et les événements",
            "Un contact qui répond",
            "Le numéro de la convention de subvention, l’emblème, la mention et la clause",
            "Les mentions légales, une page sur la confidentialité et, si la loi l’exige, une déclaration d’accessibilité",
          ],
        },
        { type: "p", text: "La publication des résultats suit sa propre règle : sauf accord contraire au sein de votre consortium, prévenez les autres partenaires au moins 15 jours à l’avance." },
        { type: "p", text: ["Pour l’accessibilité, tout dépend de l’organisation qui exploite le site. Voir ", { label: "quelles règles s’appliquent", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "Combien de temps doit-il rester en ligne ?",
      body: [
        { type: "p", text: "Le guide de l’UE sur la convention de subvention ne donne pas de durée générale en années. Il indique que le fonctionnement du site peut se poursuivre après le projet, si cela est exigé. Vérifiez l’annexe 1 et votre appel à propositions." },
        { type: "p", text: "Décidez de trois choses tant qu’il reste du budget : qui paie le nom de domaine, qui installe les mises à jour et qui peut fermer le site. Un site simple peut être converti en pages fixes qui demandent peu d’entretien." },
      ],
    },
    {
      id: "cost",
      title: "La subvention peut-elle le financer ?",
      body: [
        { type: "p", text: "La communication fait partie du projet. Ses coûts peuvent donc être éligibles, dans les conditions habituelles. Le site est un achat ou une sous-traitance, selon la description qu’en fait l’annexe 1. Consultez le service qui gère vos projets avant de commander." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Pour les montants, voir ", { label: "combien coûte le site web d’un projet de recherche", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Convention de subvention type d’Horizon Europe v1.2, juin 2026, article 17 et annexe 5 (en anglais)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Commission européenne : utilisation de l’emblème de l’UE, lignes directrices pour les bénéficiaires de financements (PDF, en anglais)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Commission européenne : communication et visibilité de l’UE (en anglais)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Agence exécutive européenne pour la recherche : comment mentionner le financement de l’UE (en anglais)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Un site pour votre projet",
    text: "Des prix de départ fixes, remise du site comprise.",
    link: { label: "Offres et prix", href: "/pricing" },
  },
};
