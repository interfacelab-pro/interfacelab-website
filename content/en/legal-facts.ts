import type { LegalFact } from "./types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Since 1 July 2026, German federal bodies may award service contracts of up to €50,000 net directly. They should rotate between suppliers.",
    sources: [
      { label: "§ 55 BHO (German Federal Budget Code)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "German Federal Government on public procurement", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "If you receive a German federal grant that applies the UVgO procurement rules, you can order services of up to €15,000 net directly, until the end of 2027. Economy and thrift still count, and your grant letter decides.",
    sources: [
      { label: "EXIST: procurement rules for grant recipients, August 2026 (PDF, in German)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: value limits for grant recipients, July 2026 (PDF, in German)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "For state and municipal bodies, the law of your state decides. The rules and limits differ between the states.",
    sources: [
      { label: "German Bundestag, research service: direct award limits in federal and state practice, March 2026 (PDF, in German)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Our three starting prices are below both amounts, €50,000 and €15,000. Your purchasing office decides which rule applies to you and whether it wants several quotes.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "German federal budget law allows payment before delivery only where this is customary or justified by special circumstances.",
    sources: [{ label: "§ 56 BHO (German Federal Budget Code)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "We build to WCAG 2.2 AA. The current legal reference, EN 301 549 v3.2.1, uses WCAG 2.1 AA.",
    sources: [
      { label: "European Commission: Web Accessibility Directive, standards and harmonisation", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "For public-sector websites in the EU, the legal reference is the standard EN 301 549 in version 3.2.1. For web pages it uses WCAG 2.1, levels A and AA.",
    sources: [
      { label: "European Commission: Web Accessibility Directive, standards and harmonisation", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "The German regulation BITV 2.0 names no WCAG version itself. It refers to the harmonised standards.",
    sources: [{ label: "BITV 2.0", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "EN 301 549 contains requirements beyond WCAG. Meeting WCAG alone does not give the legal presumption that a site conforms.",
    sources: [
      { label: "European Commission: Web Accessibility Directive, standards and harmonisation", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "A newer version, EN 301 549 v4.1.1, exists and uses WCAG 2.2. As of 25 December 2026 we found no citation in the Official Journal of the EU, so version 3.2.1 remains the reference.",
    sources: [
      { label: "Deque on EN 301 549 v4.1.1", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT on the updated standard, September 2026", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "The rules cover public-sector bodies, including many organisations that are mainly funded or controlled by the state. A research institute under private law can be covered for this reason.",
    sources: [
      { label: "§ 12 BGG (German federal definition of public bodies)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "The EU directive excludes non-governmental organisations that provide neither essential public services nor services aimed at people with disabilities.",
    sources: [{ label: "Directive (EU) 2016/2102, Article 1", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "German federal bodies must link an accessibility statement from every page, update it every year and after each major change, and say who carried out the assessment. They must also offer an electronic feedback contact, answer within one month and name the arbitration service.",
    sources: [
      { label: "BITV 2.0", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§ 12a and 12b", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "German federal bodies must also offer explanations in German Sign Language and in Easy Language (Leichte Sprache) on the home page. They cover the main content, the navigation, the accessibility statement and where to find more content of this kind. The whole website does not have to be translated.",
    sources: [{ label: "BITV 2.0, § 4", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "German federal bodies must consider accessibility when they plan and buy a website, before the build starts.",
    sources: [{ label: "BGG, §§ 12a and 12b", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "The European Accessibility Act, in Germany the BFSG, covers listed products and consumer services such as online shops and banking. It is a separate law from the public-sector rules.",
    sources: [{ label: "§ 1 BFSG", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "In Germany, storing or reading information on a visitor's device needs consent unless it is strictly necessary for the service the visitor asked for.",
    sources: [{ label: "§ 25 TDDDG", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "When a supplier processes personal data on your behalf, Article 28 GDPR requires a processor contract (Auftragsverarbeitungsvertrag, AV-Vertrag).",
    sources: [{ label: "GDPR, Article 28", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "We found no general Horizon Europe rule that every project must have its own website. Beneficiaries must provide and update a plan for dissemination, exploitation and communication. A website is one way to carry out that plan, and your own work plan may promise one.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, November 2026", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "EU-funded projects must show the EU emblem with the funding statement, \"Funded by the European Union\" or \"Co-funded by the European Union\". The grant agreement also requires a disclaimer. Copy its exact text from Article 17.3 of your agreement.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, Article 17", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "European Research Executive Agency: how to acknowledge EU funding", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Horizon Europe beneficiaries must be able to show best value for money or the lowest price, and that there was no conflict of interest. Public buyers must also follow their national procurement law.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, November 2026", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. */
export const legalDisclaimer =
  "We are a web studio, not a law firm. Please check legal points with your own purchasing, data protection or legal office.";
