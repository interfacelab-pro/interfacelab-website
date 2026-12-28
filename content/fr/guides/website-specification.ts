import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Cahier des charges d’un site web de recherche",
    description: "Dix points pour le cahier des charges d’un site web de recherche (en Allemagne : Leistungsbeschreibung), avec des phrases à copier et à adapter.",
    path: "/guides/website-specification",
  },
  title: "Que mettre dans le cahier des charges d’un site de recherche ?",
  shortAnswer: "Deux à quatre pages suffisent pour un petit site. Indiquez l’objectif, les types de page, les exigences impératives et ce que vous vérifierez avant de payer. Laissez la solution technique au prestataire, sauf si votre service informatique en a imposé une.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Pourquoi en rédiger un pour un petit site ?",
      body: [
        { type: "p", text: "Sans cahier des charges, trois prestataires chiffreront trois sites différents. Vous ne pourrez pas comparer les prix, et le service des achats risque de vous renvoyer le dossier." },
        { type: "p", text: "Les établissements allemands appellent ce document Leistungsbeschreibung. Les phrases entre guillemets ci-dessous sont des exemples. Copiez-les et modifiez ce qui ne convient pas." },
      ],
    },
    {
      id: "purpose",
      title: "1. Objectif et public",
      body: [
        { type: "p", text: "Décrivez le projet en deux phrases, puis citez les publics par ordre d’importance. « Toutes les personnes intéressées par nos recherches » n’aide pas à concevoir un site." },
        { type: "note", text: "« Le site informe les hôpitaux sur l’étude et offre aux partenaires un lieu où publier leurs résultats. Il s’adresse d’abord au personnel clinique, puis aux journalistes et au financeur. »" },
      ],
    },
    {
      id: "content",
      title: "2. Types de page et contenu",
      body: [
        { type: "p", text: "Énumérez les types de page, par exemple accueil, actualité, événement, personne, publication et texte simple. Indiquez aussi combien d’entrées vous prévoyez la première année, qui fournit les textes et les images, et dans quelles langues." },
        { type: "note", text: "« Le site est en anglais et en allemand. Le client fournit tous les textes dans les deux langues. Le prestataire saisit les 20 premières pages. »" },
      ],
    },
    {
      id: "editing",
      title: "3. Gestion du contenu",
      body: [
        { type: "p", text: "Dites combien de personnes modifieront le site, à quelle fréquence, et ce qu’elles doivent pouvoir changer. Si votre service informatique ne prend en charge qu’un seul système, indiquez-le ici. Cette exigence peut exclure de nombreux prestataires : vérifiez qu’il s’agit d’une vraie règle." },
      ],
    },
    {
      id: "data",
      title: "4. Hébergement et données personnelles",
      body: [
        { type: "p", text: "Parlez avec votre délégué à la protection des données avant de rédiger cette partie. Demandez où les données peuvent être stockées et quels services externes sont autorisés." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "« Le site est hébergé dans l’UE. Il ne charge ni polices, ni scripts, ni cartes, ni vidéos provenant de tiers avant l’accord de l’internaute. L’offre énumère tous les fournisseurs qui traitent des données personnelles, avec leur lieu d’établissement. »" },
      ],
    },
    {
      id: "accessibility",
      title: "5. Accessibilité",
      body: [
        { type: "p", text: "Indiquez une norme, un niveau et un test. Personne ne peut vérifier la phrase « Le site doit être accessible »." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Précisez aussi qui teste. Un test par le prestataire et un audit par un tiers n’ont ni le même prix ni le même poids. Pour en savoir plus : ", { label: "quelles règles d’accessibilité pour un site de recherche", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "« Le site respecte les exigences web de la norme EN 301 549 v3.2.1 et les WCAG 2.2, niveau AA. Le prestataire teste au clavier, avec un lecteur d’écran et avec un outil automatique, et remet un rapport daté avec les points ouverts. »" },
      ],
    },
    {
      id: "funder",
      title: "6. Exigences du financeur",
      body: [
        { type: "p", text: "Copiez le texte exact et les règles relatives aux logos dans votre convention de subvention. Les partenaires se souviennent souvent d’une version plus ancienne." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Dates",
      body: [
        { type: "p", text: "Indiquez la date à laquelle le site doit être en ligne, et pourquoi. Comptez ensuite à rebours. Inscrivez aussi vos propres validations dans le calendrier, car elles peuvent durer plus longtemps que la conception." },
        { type: "note", text: "« Le site doit être en ligne le 30 juin, car un rapport est attendu par le financeur. Le client commente les maquettes sous dix jours ouvrés. »" },
      ],
    },
    {
      id: "acceptance",
      title: "8. Acceptation et paiement",
      body: [
        { type: "p", text: "Notez ce que vous vérifierez avant d’accepter le travail. Cela évite aux deux parties une discussion sur les goûts à la fin. Par exemple :" },
        {
          type: "list",
          items: [
            "Tous les types de page convenus fonctionnent sur téléphone et ordinateur.",
            "Deux personnes de votre équipe éditoriale ont publié une page sans aide.",
            "Le rapport d’accessibilité est remis, et ses points ouverts font l’objet d’un accord.",
            "Avant le consentement, le site n’envoie aucune requête à un tiers.",
          ],
        },
        { type: "p", text: "Liez chaque paiement à un livrable que vous avez accepté." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Qui héberge le site après la fin du projet ?",
      body: [
        { type: "p", text: "Décidez-le maintenant et mettez-le par écrit. Indiquez combien de temps le site doit rester en ligne et qui en est responsable lorsque l’équipe du projet n’existe plus. Demandez un prix annuel distinct pour l’hébergement et la maintenance." },
        { type: "note", text: "« Le site reste en ligne pendant cinq ans après la fin du projet. L’offre indique le coût annuel de l’hébergement, des mises à jour et des sauvegardes. »" },
      ],
    },
    {
      id: "handover",
      title: "10. Droits et remise du site",
      body: [
        { type: "p", text: "Énumérez ce que vous voulez recevoir : code source, fichiers de conception, accès à tous les comptes et mode d’emploi écrit. Mettez le nom de domaine et l’hébergement au nom de votre organisation dès le premier jour." },
        { type: "note", text: "« Au dernier paiement, le client reçoit tous les droits sur le code et la conception graphique réalisés pour cette commande. Un autre prestataire doit pouvoir poursuivre le travail avec les documents remis. »" },
      ],
    },
    {
      id: "compare",
      title: "Comment comparer les offres ?",
      body: [
        { type: "p", text: ["Fixez les critères avant l’arrivée des offres. Deux appels publiés montrent comment procèdent des acheteurs pour leurs projets. Le ", { label: "ZOE Institute (PDF, en anglais)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " a attribué 40 % au prix, 30 % à l’expérience et aux compétences techniques, et 10 % à chacun des critères suivants : expérience de projets publics ou européens, langue, conception inclusive et accessible. ", { label: "OPERAS (PDF, en anglais)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " a attribué 30 points au prix et 14 points à chacun des critères suivants : accessibilité, conception graphique et plan de mise en œuvre."] },
        { type: "p", text: ["Pour une petite commande, un tableau avec le prix, les éléments manquants et les questions ouvertes peut suffire. Votre service des achats connaît la forme requise. Pour le budget lui-même, voir ", { label: "combien coûte le site web d’un projet de recherche", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute : avis de marché, 2025 (PDF, en anglais)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS : demande de propositions, juin 2026 (PDF, en anglais)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nos réponses à ces points",
    text: "Hébergement, données personnelles, accessibilité et remise du site chez Interface Lab, sur une seule page.",
    link: { label: "Achats et protection des données", href: "/procurement" },
  },
};
