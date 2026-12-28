import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "Combien coûte le site web d’un projet de recherche ?",
    description: "Budgets publiés de 700 € à 54 621 €, ce qui fait monter le prix, un calcul sur trois ans et les coûts souvent oubliés.",
    path: "/guides/research-project-website-cost",
  },
  title: "Combien coûte le site web d’un projet de recherche ?",
  shortAnswer: `Les chiffres publiés vont de 700 € pour un site prêt à l’emploi à plus de 50 000 € pour un site avec base de données. Chez Interface Lab, un Site de projet coûte à partir de ${prices.project} HT. Prévoyez aussi les années suivantes : l’hébergement et notre plus petite formule de maintenance ajoutent environ 1 300 € par an.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "Combien paient les autres ?",
      body: [
        { type: "p", text: "Peu d’agences publient leurs prix. En décembre 2026, nous avons lu les sites de onze prestataires qui travaillent pour la recherche et le secteur public en Europe. Un seul indiquait des chiffres sur la page que nous avons lue. Les appels d’offres sont une meilleure source, car les acheteurs publics indiquent souvent un budget." },
        {
          type: "table",
          caption: "Prix et budgets publiés, 2025 et 2026",
          head: ["Ce qui a été proposé ou acheté", "Montant"],
          rows: [
            ["Site de projet prêt à l’emploi d’un prestataire spécialisé", "700 € ou 1 500 €, plus 15 € par mois"],
            ["Notre offre Site de projet", `à partir de ${prices.project} HT`],
            ["Refonte et extension de trois plateformes Drupal, OPERAS, Bruxelles, 2026", "environ 45 000 € HT"],
            ["Extension d’un site de projet WordPress avec une base de données, ZOE Institute, Cologne, 2025", "54 621,85 € HT"],
          ],
        },
        { type: "p", text: "Ces montants correspondent à des prestations très différentes. Ils montrent donc une fourchette, pas une moyenne. Les petites commandes directes sont rarement publiées : nous n’en avons presque pas trouvé de trace publique." },
      ],
    },
    {
      id: "drivers",
      title: "Qu’est-ce qui fait monter le prix ?",
      body: [
        { type: "p", text: "Le nombre de pages compte moins qu’on ne le croit souvent. Vingt pages de publications qui partagent la même mise en page sont vite réalisées. Quatre pages avec quatre mises en page ne le sont pas." },
        {
          type: "list",
          items: [
            "Types de page : chaque nouvelle mise en page est conçue, développée et testée.",
            "Langues : chacune ajoute du travail dans l’outil de gestion de contenu (CMS), les menus et les tests. Demandez si la traduction est comprise.",
            "Identité visuelle : si le projet n’a pas de logo, quelqu’un doit en créer un et le faire accepter par le consortium.",
            "Fonctions : les connexions, les bases de données et les dépôts de dossiers exigent des mesures de sécurité, puis une assistance.",
            "Ancien contenu : transférer 300 actualités à la main peut prendre plus de temps que de réaliser le site.",
            "Validations : trois séries de remarques de huit partenaires coûtent de vraies heures.",
          ],
        },
        { type: "p", text: "Le dernier point ne dépend que de vous. Désignez une personne qui réunit les remarques et a le dernier mot." },
      ],
    },
    {
      id: "three-years",
      title: "Combien cela coûte-t-il sur trois ans ?",
      body: [
        { type: "p", text: "La réalisation se paie une fois. Les mises à jour et les petites modifications reviennent chaque année. Voici un même site avec trois façons de l’entretenir, calculées avec nos propres prix." },
        {
          type: "table",
          caption: "Site de projet sur trois ans, HT, sans l’hébergement, le nom de domaine ni le coût du CMS",
          head: ["Poste", "Care", "Interventions ponctuelles", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x €99 = €1,188; 16 x €85 = €1,360; 12 x €500 = €6,000. */
          rows: [
            ["Site web", "4 500 €", "4 500 €", "4 500 €"],
            ["Première année", "1 188 €", "1 360 €", "6 000 €"],
            ["Deuxième année", "1 188 €", "1 360 €", "6 000 €"],
            ["Troisième année", "1 188 €", "1 360 €", "6 000 €"],
            ["Total", "8 064 €", "8 580 €", "22 500 €"],
          ],
        },
        { type: "p", text: "Care couvre les mises à jour, les contrôles et trois heures de petites modifications par an. Care Plus commence à 500 € par mois et comprend quatre heures de travail chaque mois : cette formule convient à un site qui évolue sans cesse. Pour les interventions ponctuelles, le calcul suppose 16 heures par an à 85 €. Ce nombre est un exemple. Entre deux interventions, personne ne surveille le site : c’est à votre équipe de remarquer les problèmes." },
        { type: "p", text: "Un hébergement standard en Allemagne et un nom de domaine coûtent environ 105 € par an. Le CMS a son propre prix. Sanity, par exemple, est gratuit ou coûte 720 $ par an pour quatre comptes avec la formule payante." },
        { type: "p", text: "Demandez à chaque prestataire le coût annuel. Un devis qui ne contient que la réalisation est incomplet." },
      ],
    },
    {
      id: "after-the-grant",
      title: "Qu’est-ce qui continue après la subvention ?",
      body: [
        { type: "p", text: "L’hébergement, le nom de domaine, les licences et les mises à jour continuent tant que le site est en ligne. Demandez tôt à votre financeur s’il prend en charge des coûts après la fin de la subvention. Sinon, décidez quel partenaire prend le relais." },
        { type: "p", text: ["Certains établissements en font une condition. En Allemagne, l’", { label: "université de Kassel (en allemand)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " n’autorise les sites réalisés par des agences externes que dans des cas exceptionnels et justifiés. L’hébergement, la maintenance et la sécurité doivent alors être financés pendant toute la durée de vie du site."] },
        { type: "h3", text: "Les coûts souvent absents du budget" },
        {
          type: "list",
          items: [
            "Les photos, les vidéos et les polices payantes",
            "Les licences du CMS",
            "Un audit d’accessibilité indépendant, si votre établissement en demande un",
            "Les vidéos en langue des signes et les textes faciles à lire et à comprendre, si vous êtes un organisme fédéral allemand",
            "Votre propre temps, surtout pour réunir les textes des partenaires",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Un projet Horizon Europe a-t-il besoin de son propre site ?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Posez-vous deux autres questions. Votre université ou votre institut propose-t-il des pages de projet ? Les partenaires ont-ils besoin d’une adresse neutre, qui n’appartienne à aucun d’eux ? Si une page sur un site existant suffit, vous économisez chaque année." },
        { type: "p", text: ["Ce qu’un tel site doit afficher : ", { label: "règles et points à vérifier pour Horizon Europe", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Pouvons-nous commander sans appel d’offres ?",
      body: [
        { type: "p", text: "Cela dépend de votre statut et du droit applicable. Interrogez votre service des achats avant de demander des devis. En Allemagne, les seuils varient :" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "Comment justifier le prix ?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Envoyez un court ", { label: "cahier des charges", href: "/guides/website-specification" }, " à plusieurs prestataires et demandez à chacun les mêmes lignes : conception, développement, tests d’accessibilité, formation et remise, coûts annuels et tarif horaire pour les modifications."] },
        { type: "p", text: "Conservez les devis, avec un paragraphe qui explique le choix du prestataire. Si une offre est beaucoup moins chère, regardez ce qui manque avant de comparer les totaux." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute : avis de marché, 2025 (PDF, en anglais)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS : demande de propositions, juin 2026 (PDF, en anglais)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Université de Kassel : règles pour les sites web externes (en allemand)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nos propres prix",
    text: "Trois prix de départ, et ce qui n’est pas compris.",
    link: { label: "Offres et prix", href: "/pricing" },
  },
};
