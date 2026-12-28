import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the German pages lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

const wadSource = {
  label: "Europäische Kommission: Richtlinie über den barrierefreien Zugang zu Websites, Normen und Harmonisierung (auf Englisch)",
  href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation",
};
const agaSource = {
  label: "Kommentierte Finanzhilfevereinbarung der EU (Annotated Grant Agreement) v3.0, November 2026 (auf Englisch)",
  href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf",
};

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Stellen des Bundes dürfen Dienstleistungen seit dem 1. Juli 2026 bis zu einem Auftragswert von 50.000\u00a0€ netto direkt beauftragen. Sie sollen dabei zwischen den Unternehmen wechseln.",
    sources: [
      { label: "§\u00a055 BHO (Bundeshaushaltsordnung)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Bundesregierung zur öffentlichen Vergabe", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Wenn Sie eine Zuwendung des Bundes erhalten, für die die UVgO gilt, können Sie Dienstleistungen bis Ende 2027 bis zu einem Wert von 15.000\u00a0€ netto direkt beauftragen. Wirtschaftlichkeit und Sparsamkeit gelten weiterhin, und maßgeblich ist Ihr Zuwendungsbescheid.",
    sources: [
      { label: "EXIST: Vergaberegeln für Zuwendungsempfänger, August 2026 (PDF)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: Wertgrenzen für Zuwendungsempfänger, Juli 2026 (PDF)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "Für Stellen der Länder und Kommunen ist das Recht Ihres Landes maßgeblich. Regeln und Wertgrenzen unterscheiden sich von Land zu Land.",
    sources: [
      { label: "Deutscher Bundestag, Wissenschaftliche Dienste: Wertgrenzen für Direktaufträge in Bund und Ländern, März 2026 (PDF)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Unsere drei Einstiegspreise liegen unter beiden Beträgen, 50.000\u00a0€ und 15.000\u00a0€. Ihre Beschaffungsstelle entscheidet, welche Regel für Sie gilt und ob sie mehrere Angebote verlangt.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "Das Haushaltsrecht des Bundes erlaubt eine Zahlung vor der Leistung nur, wenn dies allgemein üblich oder durch besondere Umstände gerechtfertigt ist.",
    sources: [{ label: "§\u00a056 BHO (Bundeshaushaltsordnung)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "Wir bauen nach WCAG 2.2 AA. Die derzeit rechtlich maßgebliche Norm, EN 301 549 v3.2.1, verwendet WCAG 2.1 AA.",
    sources: [wadSource],
    checked,
  },
  wcagLegalVersion: {
    text: "Für Websites öffentlicher Stellen in der EU ist die Norm EN 301 549 in der Version 3.2.1 rechtlich maßgeblich. Für Webseiten verwendet sie WCAG 2.1, Stufen A und AA.",
    sources: [wadSource],
    checked,
  },
  bitvVersion: {
    text: "Die BITV 2.0 nennt selbst keine WCAG-Version. Sie verweist auf die harmonisierten Normen.",
    sources: [{ label: "BITV 2.0", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "Die EN 301 549 enthält Anforderungen, die über die WCAG hinausgehen. Wer nur die WCAG erfüllt, kann sich nicht auf die gesetzliche Vermutung der Konformität berufen.",
    sources: [wadSource],
    checked,
  },
  wcagNext: {
    text: "Es gibt eine neuere Version, EN 301 549 v4.1.1, die WCAG 2.2 verwendet. Bis zum 25. Dezember 2026 haben wir im Amtsblatt der EU keinen Verweis auf sie gefunden. Maßgeblich bleibt daher Version 3.2.1.",
    sources: [
      { label: "Deque zur EN 301 549 v4.1.1 (auf Englisch)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT zur aktualisierten Norm, September 2026 (auf Englisch)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "Die Regeln gelten für öffentliche Stellen. Dazu zählen auch viele Organisationen, die überwiegend vom Staat finanziert oder kontrolliert werden. Aus diesem Grund kann auch ein privatrechtlich organisiertes Forschungsinstitut darunterfallen.",
    sources: [
      { label: "§\u00a012 BGG (Öffentliche Stellen des Bundes)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "Die EU-Richtlinie nimmt Nichtregierungsorganisationen aus, die weder für die Öffentlichkeit wesentliche Dienstleistungen noch speziell auf Menschen mit Behinderungen ausgerichtete Dienstleistungen anbieten.",
    sources: [{ label: "Richtlinie (EU) 2016/2102, Artikel 1 (auf Englisch)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Stellen des Bundes müssen auf jeder Seite eine Erklärung zur Barrierefreiheit verlinken, sie jährlich und nach jeder wesentlichen Änderung aktualisieren und angeben, wer die Bewertung vorgenommen hat. Außerdem müssen sie eine elektronische Kontaktmöglichkeit für Rückmeldungen anbieten, innerhalb eines Monats antworten und die Schlichtungsstelle nennen.",
    sources: [
      { label: "BITV 2.0", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§\u00a012a und 12b", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Stellen des Bundes müssen auf der Startseite außerdem Erläuterungen in Deutscher Gebärdensprache und in Leichter Sprache anbieten. Diese behandeln die wesentlichen Inhalte, die Navigation, die Erklärung zur Barrierefreiheit und Hinweise auf weitere Inhalte dieser Art. Die gesamte Website muss nicht übersetzt werden.",
    sources: [{ label: "BITV 2.0, §\u00a04", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Stellen des Bundes müssen die Barrierefreiheit schon bei der Planung und Beschaffung einer Website berücksichtigen, bevor die Umsetzung beginnt.",
    sources: [{ label: "BGG, §§\u00a012a und 12b", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "Der European Accessibility Act, in Deutschland das BFSG, gilt für bestimmte Produkte und bestimmte Dienstleistungen für Verbraucherinnen und Verbraucher, zum Beispiel Onlineshops und Bankdienste. Es ist ein eigenes Gesetz neben den Regeln für öffentliche Stellen.",
    sources: [{ label: "§\u00a01 BFSG", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "In Deutschland ist eine Einwilligung nötig, um Informationen auf dem Gerät der Besuchenden zu speichern oder auszulesen, es sei denn, dies ist für den gewünschten Dienst unbedingt erforderlich.",
    sources: [{ label: "§\u00a025 TDDDG", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Wenn ein Dienstleister in Ihrem Auftrag personenbezogene Daten verarbeitet, verlangt Artikel 28 DSGVO einen Auftragsverarbeitungsvertrag (AV-Vertrag).",
    sources: [{ label: "DSGVO, Artikel 28 (auf Englisch)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "Wir haben keine allgemeine Regel in Horizont Europa gefunden, nach der jedes Projekt eine eigene Website haben muss. Die Begünstigten müssen einen Plan für die Nutzung und Verbreitung der Ergebnisse und für die Kommunikation vorlegen und aktualisieren. Eine Website ist ein Weg, diesen Plan umzusetzen, und Ihr eigener Arbeitsplan kann eine zusagen.",
    sources: [agaSource],
    checked,
  },
  euEmblem: {
    text: "EU-finanzierte Projekte müssen das EU-Emblem mit der Finanzierungserklärung zeigen: „Finanziert von der Europäischen Union“ oder „Kofinanziert von der Europäischen Union“. Die Finanzhilfevereinbarung verlangt außerdem einen Haftungsausschluss. Übernehmen Sie den genauen Wortlaut aus Artikel 17.3 Ihrer Vereinbarung.",
    sources: [
      { ...agaSource, label: "Kommentierte Finanzhilfevereinbarung der EU (Annotated Grant Agreement) v3.0, Artikel 17 (auf Englisch)" },
      { label: "Europäische Exekutivagentur für die Forschung (REA): Hinweis auf die EU-Förderung (auf Englisch)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Begünstigte von Horizont Europa müssen nachweisen können, dass sie das beste Preis-Leistungs-Verhältnis oder den niedrigsten Preis gewählt haben und dass kein Interessenkonflikt bestand. Öffentliche Auftraggeber müssen zusätzlich ihr nationales Vergaberecht einhalten.",
    sources: [agaSource],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. */
export const legalDisclaimer =
  "Wir sind ein Webstudio, keine Rechtsanwaltskanzlei. Bitte klären Sie rechtliche Fragen mit Ihrer Beschaffungsstelle, Ihren Datenschutzbeauftragten oder Ihrer Rechtsabteilung.";
