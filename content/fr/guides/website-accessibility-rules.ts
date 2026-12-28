import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Accessibilité d’un site de recherche : règles UE, Allemagne",
    description: "Votre projet ou institut est-il concerné par la loi, quelle version des WCAG compte aujourd’hui et que doit publier un organisme public en Allemagne ?",
    path: "/guides/website-accessibility-rules",
  },
  title: "Quelles règles d’accessibilité pour un site de recherche ?",
  shortAnswer: "Cela dépend de l’organisation qui exploite le site. Un organisme du secteur public doit rendre son site accessible. La norme de référence est EN 301 549, qui s’appuie aujourd’hui sur les WCAG 2.1 AA. En Allemagne, le droit fédéral ou celui du Land ajoute des obligations, comme une déclaration d’accessibilité. Pour une organisation privée, l’accessibilité peut tout de même être une condition de son financement.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "La loi s’applique-t-elle à notre institut ?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "Dans un consortium, demandez quel partenaire exploite le site. Un site géré par une université publique n’est pas dans la même situation qu’un site géré par une association privée, même si tous deux présentent le même projet." },
        {
          type: "table",
          caption: "Première orientation, à faire confirmer par votre service juridique.",
          head: ["Exploitant du site", "Situation probable"],
          rows: [
            ["Université publique, institut fédéral ou d’un Land", "Les règles du secteur public s’appliquent"],
            ["Institut de droit privé, financé surtout par l’État", "Peut être concerné : vérifiez le financement et le contrôle"],
            ["Fondation ou association privée", "Souvent non concernée : vérifiez les conditions de votre subvention"],
            ["Entreprise indépendante issue de la recherche", "En général hors des règles du secteur public"],
          ],
        },
        { type: "p", text: "En Allemagne, les organismes fédéraux relèvent du droit fédéral et ceux des Länder du droit de leur Land. Chacun des 16 Länder a ses propres règles : ne copiez donc pas le texte d’un autre institut sans vérifier." },
      ],
    },
    {
      id: "version",
      title: "Quelle version des WCAG est exigée ?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Pour un nouveau site, nous conseillons de suivre dès maintenant les WCAG 2.2 AA. Elles ajoutent quelques critères, par exemple sur la taille des zones cliquables et sur les saisies répétées dans les formulaires. Dans le contrat, indiquez aussi la version d’EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "Que devons-nous publier ?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "Le droit des Länder peut différer sur ces deux points. Les vidéos en langue des signes et les textes faciles à lire et à comprendre sont réalisés par des prestataires spécialisés : demandez des devis assez tôt." },
        { type: "h3", text: "Ce qu’une déclaration d’accessibilité doit indiquer" },
        {
          type: "list",
          items: [
            "Le site concerné et la norme utilisée",
            "Dans quelle mesure le site respecte la norme, et quelles parties ne la respectent pas",
            "Pourquoi ces parties ne sont pas accessibles, et où trouver une alternative accessible",
            "Quand et par qui le site a été testé",
            "Comment signaler un obstacle, et où faire une réclamation si la réponse n’est pas satisfaisante",
          ],
        },
        { type: "p", text: "Le prestataire peut fournir les résultats des tests. La déclaration elle-même est la vôtre, car votre organisation en répond." },
      ],
    },
    {
      id: "order",
      title: "Que demander au prestataire ?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "C’est aussi moins cher. Changer une couleur trop peu contrastée prend une minute dans une maquette. Après la mise en ligne, la même correction peut toucher toutes les pages et les imprimés." },
        {
          type: "list",
          ordered: true,
          items: [
            "Quelle norme, quelle version et quel niveau suivez-vous ?",
            "Quels tests faites-vous à la main, et lesquels avec un outil ?",
            "Que contiendra le rapport ?",
            "Qui corrige les défauts, et aux frais de qui ?",
          ],
        },
        { type: "p", text: "Les outils automatiques ne trouvent qu’une partie des problèmes. Un outil peut vous dire qu’une image n’a pas de texte alternatif. Il ne peut pas vous dire que ce texte est faux. Une personne doit utiliser le site au clavier et avec un lecteur d’écran." },
      ],
    },
    {
      id: "daily-work",
      title: "Comment le site reste-t-il accessible ?",
      body: [
        { type: "p", text: "Chaque nouveau contenu peut ajouter un obstacle. Ces habitudes en évitent beaucoup :" },
        {
          type: "list",
          items: [
            "Rédigez un texte alternatif pour les images porteuses d’information, surtout pour les graphiques.",
            "Utilisez les titres pour structurer le texte, et dans le bon ordre.",
            "Rédigez des liens compréhensibles hors contexte. « Rapport annuel 2026 » vaut mieux que « ici ».",
            "Ajoutez des sous-titres aux vidéos.",
            "Publiez les résultats d’abord sous forme de pages web. Un fichier PDF demande son propre travail d’accessibilité.",
          ],
        },
        { type: "p", text: "Formez toutes les personnes qui modifient le site, et recommencez lorsque l’équipe change." },
      ],
    },
    {
      id: "eaa",
      title: "Et l’acte législatif européen sur l’accessibilité ?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Un site qui se limite à informer sur la recherche n’est pas dans le même cas qu’une boutique en ligne. Si votre site vend des billets, des livres ou des cours à des consommateurs, interrogez aussi votre service juridique sur cette loi." },
      ],
    },
    {
      id: "checklist",
      title: "Liste de contrôle",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Désignez l’organisation qui exploite le site.",
            "Demandez par écrit à votre service juridique si elle est concernée, et par quelle loi.",
            "Inscrivez la norme, sa version et les tests dans votre cahier des charges.",
            "Réservez un budget pour la langue des signes et le langage facile à lire et à comprendre, si vous en avez besoin.",
            "Décidez qui met à jour la déclaration.",
          ],
        },
        { type: "p", text: [{ label: "Le cahier des charges d’un site web de recherche", href: "/guides/website-specification" }] },
        { type: "note", text: legalDisclaimer },
      ],
    },
  ],
  sources: [
    ...legal.wcagLegalVersion.sources,
    ...legal.wcagNext.sources,
    ...legal.whoIsCovered.sources,
    ...legal.ngoExclusion.sources,
    ...legal.signLanguage.sources,
    ...legal.bfsg.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Notre approche de l’accessibilité",
    text: "Norme, tests, rapport et limites, à l’intention de vos responsables de l’accessibilité.",
    link: { label: "Nos réponses sur l’accessibilité", href: "/procurement#accessibility" },
  },
};
