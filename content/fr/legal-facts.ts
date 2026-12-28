import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Depuis le 1er juillet 2026, les organismes fédéraux allemands peuvent attribuer directement des marchés de services jusqu’à 50 000 € HT. Ils doivent en principe alterner entre les prestataires.",
    sources: [
      { label: "§ 55 BHO (code budgétaire fédéral allemand, en allemand)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Gouvernement fédéral allemand : les marchés publics (en allemand)", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Si vous recevez une subvention fédérale allemande soumise aux règles de passation de l’UVgO, vous pouvez, jusqu’à la fin de 2027, commander directement des services pour un montant maximal de 15 000 € HT. Les principes d’économie et de bonne gestion restent applicables, et c’est votre décision d’attribution de subvention qui prévaut.",
    sources: [
      { label: "EXIST : règles de passation pour les bénéficiaires de subventions, août 2026 (PDF, en allemand)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB : seuils applicables aux bénéficiaires de subventions, juillet 2026 (PDF, en allemand)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "Pour les organismes des Länder et des communes allemandes, c’est le droit du Land qui s’applique. Les règles et les seuils varient d’un Land à l’autre.",
    sources: [
      { label: "Service de recherche du Bundestag : seuils de commande directe, pratique fédérale et des Länder, mars 2026 (PDF, en allemand)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Nos trois prix de départ sont inférieurs à ces deux montants, 50 000 € et 15 000 €. Votre service des achats détermine la règle qui s’applique à vous et décide s’il souhaite plusieurs devis.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "Le droit budgétaire fédéral allemand n’autorise le paiement avant livraison que si cela est d’usage ou justifié par des circonstances particulières.",
    sources: [{ label: "§ 56 BHO (code budgétaire fédéral allemand, en allemand)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "Nous réalisons nos sites selon les WCAG 2.2 AA. La référence juridique actuelle, EN 301 549 v3.2.1, s’appuie sur les WCAG 2.1 AA.",
    sources: [
      { label: "Commission européenne : directive sur l’accessibilité du web, normes et harmonisation (en anglais)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "Pour les sites web du secteur public dans l’UE, la référence juridique est la norme EN 301 549 dans sa version 3.2.1. Pour les pages web, elle s’appuie sur les WCAG 2.1, niveaux A et AA.",
    sources: [
      { label: "Commission européenne : directive sur l’accessibilité du web, normes et harmonisation (en anglais)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "Le règlement allemand BITV 2.0 ne cite lui-même aucune version des WCAG. Il renvoie aux normes harmonisées.",
    sources: [{ label: "BITV 2.0 (en allemand)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "La norme EN 301 549 contient des exigences qui vont au-delà des WCAG. Respecter les seules WCAG ne donne pas droit à la présomption légale de conformité.",
    sources: [
      { label: "Commission européenne : directive sur l’accessibilité du web, normes et harmonisation (en anglais)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "Une version plus récente, EN 301 549 v4.1.1, existe et s’appuie sur les WCAG 2.2. Au 25 décembre 2026, nous n’avons trouvé aucune référence à cette version au Journal officiel de l’UE. La version 3.2.1 reste donc la référence.",
    sources: [
      { label: "Deque, à propos d’EN 301 549 v4.1.1 (en anglais)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT, à propos de la norme mise à jour, septembre 2026 (en anglais)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "Les règles s’appliquent aux organismes du secteur public, y compris à de nombreuses organisations principalement financées ou contrôlées par l’État. Un institut de recherche de droit privé peut être concerné à ce titre.",
    sources: [
      { label: "§ 12 BGG (définition des organismes publics en droit fédéral allemand, en allemand)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "La directive de l’UE exclut les organisations non gouvernementales qui ne fournissent ni services essentiels pour le public, ni services destinés aux personnes handicapées.",
    sources: [{ label: "Directive (UE) 2016/2102, article 1er (en anglais)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Les organismes fédéraux allemands doivent proposer sur chaque page un lien vers une déclaration d’accessibilité, la mettre à jour chaque année et après toute modification importante, et indiquer qui a réalisé l’évaluation. Ils doivent aussi offrir un mécanisme électronique de retour d’information, répondre dans un délai d’un mois et indiquer l’organe de conciliation.",
    sources: [
      { label: "BITV 2.0 (en allemand)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§ 12a et 12b (en allemand)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Les organismes fédéraux allemands doivent aussi proposer, sur la page d’accueil, des explications en langue des signes allemande et en langage facile à lire et à comprendre (Leichte Sprache). Elles portent sur les contenus principaux, la navigation, la déclaration d’accessibilité et l’endroit où trouver d’autres contenus de ce type. Il n’est pas nécessaire de traduire tout le site.",
    sources: [{ label: "BITV 2.0, § 4 (en allemand)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Les organismes fédéraux allemands doivent tenir compte de l’accessibilité dès la planification et l’achat d’un site web, avant le début du développement.",
    sources: [{ label: "BGG, §§ 12a et 12b (en allemand)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "L’acte législatif européen sur l’accessibilité, transposé en Allemagne par la loi BFSG, s’applique à une liste définie de produits et de services aux consommateurs, comme les boutiques en ligne et les services bancaires. Il est distinct des règles du secteur public.",
    sources: [{ label: "§ 1 BFSG (en allemand)", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "En Allemagne, stocker ou lire des informations sur l’appareil d’une personne exige son consentement, sauf si cela est strictement nécessaire au service qu’elle a demandé.",
    sources: [{ label: "§ 25 TDDDG (en allemand)", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Lorsqu’un prestataire traite des données à caractère personnel pour votre compte, l’article 28 du RGPD exige un contrat de sous-traitance (en Allemagne : Auftragsverarbeitungsvertrag, AV-Vertrag).",
    sources: [{ label: "RGPD, article 28 (en anglais)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "Nous n’avons trouvé dans Horizon Europe aucune règle générale imposant à chaque projet d’avoir son propre site web. Les bénéficiaires doivent fournir et tenir à jour un plan de diffusion, d’exploitation et de communication. Un site web est un moyen de le mettre en œuvre, et votre propre plan de travail peut en prévoir un.",
    sources: [
      { label: "Convention de subvention annotée de l’UE v3.0, novembre 2026 (en anglais)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "Les projets financés par l’UE doivent afficher l’emblème de l’UE avec la mention de financement « Financé par l’Union européenne » ou « Cofinancé par l’Union européenne ». La convention de subvention exige aussi une clause de non-responsabilité. Reprenez-en le texte exact, qui figure à l’article 17.3 de votre convention.",
    sources: [
      { label: "Convention de subvention annotée de l’UE v3.0, article 17 (en anglais)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "Agence exécutive européenne pour la recherche : comment mentionner le financement de l’UE (en anglais)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Les bénéficiaires d’Horizon Europe doivent pouvoir démontrer qu’ils ont retenu le meilleur rapport qualité-prix ou le prix le plus bas, et qu’il n’y avait pas de conflit d’intérêts. Les acheteurs publics doivent aussi respecter leur droit national des marchés publics.",
    sources: [
      { label: "Convention de subvention annotée de l’UE v3.0, novembre 2026 (en anglais)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. The last sentence exists in translations only. */
export const legalDisclaimer =
  "Nous sommes un studio web, pas un cabinet d’avocats. Faites vérifier les points juridiques par votre service des achats, votre service juridique ou les responsables de la protection des données. Les règles nationales citées ici sont celles de l’Allemagne ; dans votre pays, d’autres règles peuvent s’appliquer.";
