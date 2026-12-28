import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Dal 1º luglio 2026 gli enti federali tedeschi possono affidare direttamente appalti di servizi fino a 50.000\u00a0€ netti. Dovrebbero alternare i fornitori.",
    sources: [
      { label: "§\u00a055 BHO (legge federale tedesca sul bilancio, in tedesco)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Governo federale tedesco sugli appalti pubblici (in tedesco)", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Se ricevete una sovvenzione federale tedesca che prevede le norme sugli appalti dell’UVgO, potete ordinare direttamente servizi fino a 15.000\u00a0€ netti, fino alla fine del 2027. Restano validi i principi di economicità e parsimonia, e fa fede il vostro provvedimento di concessione.",
    sources: [
      { label: "EXIST: norme sugli appalti per chi riceve sovvenzioni, agosto 2026 (PDF, in tedesco)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: limiti di valore per chi riceve sovvenzioni, luglio 2026 (PDF, in tedesco)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "Per gli enti dei Länder e gli enti comunali tedeschi vale il diritto del rispettivo Land. Norme e limiti variano da un Land all’altro.",
    sources: [
      { label: "Bundestag tedesco, servizio di ricerca: limiti per l’affidamento diretto nella prassi di Federazione e Länder, marzo 2026 (PDF, in tedesco)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "I nostri tre prezzi di partenza sono inferiori a entrambi gli importi tedeschi, 50.000\u00a0€ e 15.000\u00a0€. Il vostro ufficio acquisti decide quale norma vale per voi e se vuole più preventivi.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "Il diritto federale tedesco del bilancio consente il pagamento prima della prestazione solo se è d’uso o giustificato da circostanze particolari.",
    sources: [{ label: "§\u00a056 BHO (legge federale tedesca sul bilancio, in tedesco)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "Realizziamo i siti secondo le WCAG 2.2 AA. L’attuale riferimento giuridico, la norma EN 301 549 v3.2.1, usa le WCAG 2.1 AA.",
    sources: [
      { label: "Commissione europea: direttiva sull’accessibilità del web, norme e armonizzazione (in inglese)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "Per i siti web degli enti pubblici nell’UE, il riferimento giuridico è la norma EN 301 549 nella versione 3.2.1. Per le pagine web usa le WCAG 2.1, livelli A e AA.",
    sources: [
      { label: "Commissione europea: direttiva sull’accessibilità del web, norme e armonizzazione (in inglese)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "Il regolamento tedesco BITV 2.0 non indica una versione delle WCAG. Rinvia alle norme armonizzate.",
    sources: [{ label: "BITV 2.0 (in tedesco)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "La norma EN 301 549 contiene requisiti che vanno oltre le WCAG. Il solo rispetto delle WCAG non conferisce la presunzione di conformità.",
    sources: [
      { label: "Commissione europea: direttiva sull’accessibilità del web, norme e armonizzazione (in inglese)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "Esiste una versione più recente, la EN 301 549 v4.1.1, che usa le WCAG 2.2. Al 25 dicembre 2026 non ne abbiamo trovato il riferimento nella Gazzetta ufficiale dell’Unione europea, quindi il riferimento resta la versione 3.2.1.",
    sources: [
      { label: "Deque sulla norma EN 301 549 v4.1.1 (in inglese)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT sulla norma aggiornata, settembre 2026 (in inglese)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "Le norme riguardano gli enti pubblici, comprese molte organizzazioni finanziate in prevalenza o controllate dallo Stato. Per questo motivo può rientrarvi anche un istituto di ricerca di diritto privato.",
    sources: [
      { label: "§\u00a012 BGG (definizione federale tedesca di ente pubblico, in tedesco)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "La direttiva UE esclude le organizzazioni non governative che non forniscono né servizi pubblici essenziali né servizi destinati alle persone con disabilità.",
    sources: [{ label: "Direttiva (UE) 2016/2102, articolo 1 (in inglese)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Gli enti federali tedeschi devono inserire in ogni pagina un link alla dichiarazione di accessibilità, aggiornarla ogni anno e dopo ogni modifica importante, e indicare chi ha svolto la valutazione. Devono inoltre offrire un contatto elettronico per le segnalazioni, rispondere entro un mese e indicare l’organismo di conciliazione.",
    sources: [
      { label: "BITV 2.0 (in tedesco)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§\u00a012a e 12b (in tedesco)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Gli enti federali tedeschi devono inoltre offrire, nella pagina iniziale, spiegazioni in lingua dei segni tedesca e in lingua facile (Leichte Sprache). Riguardano i contenuti principali, la navigazione, la dichiarazione di accessibilità e dove trovare altri contenuti di questo tipo. Non è necessario tradurre l’intero sito.",
    sources: [{ label: "BITV 2.0, §\u00a04 (in tedesco)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Gli enti federali tedeschi devono tenere conto dell’accessibilità quando pianificano e acquistano un sito web, prima che inizi la realizzazione.",
    sources: [{ label: "BGG, §§\u00a012a e 12b (in tedesco)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "L’atto europeo sull’accessibilità (European Accessibility Act), in Germania la legge BFSG, riguarda determinati prodotti e servizi per i consumatori, come i negozi online e i servizi bancari. È una normativa distinta da quella per gli enti pubblici.",
    sources: [{ label: "§\u00a01 BFSG (in tedesco)", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "In Germania, per archiviare o leggere informazioni sul dispositivo di chi visita un sito serve il consenso, a meno che ciò non sia strettamente necessario per il servizio richiesto dalla persona.",
    sources: [{ label: "§\u00a025 TDDDG (in tedesco)", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Quando un fornitore tratta dati personali per vostro conto, l’articolo 28 del GDPR richiede un accordo sul trattamento dei dati con il fornitore come responsabile del trattamento (in tedesco Auftragsverarbeitungsvertrag, AV-Vertrag).",
    sources: [{ label: "GDPR, articolo 28 (in inglese)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "Non abbiamo trovato alcuna regola generale di Orizzonte Europa che imponga a ogni progetto un sito web proprio. I beneficiari devono presentare e aggiornare un piano di diffusione, sfruttamento e comunicazione. Un sito è uno dei modi per attuarlo, e il vostro piano di lavoro può prevederne uno.",
    sources: [
      { label: "Convenzione di sovvenzione UE commentata (Annotated Grant Agreement) v3.0, novembre 2026 (in inglese)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "I progetti finanziati dall’UE devono mostrare l’emblema dell’UE con la dichiarazione di finanziamento, “Finanziato dall’Unione europea” o “Cofinanziato dall’Unione europea”. La convenzione di sovvenzione richiede anche una clausola di esclusione della responsabilità. Copiatene il testo esatto dall’articolo 17.3 della vostra convenzione.",
    sources: [
      { label: "Convenzione di sovvenzione UE commentata (Annotated Grant Agreement) v3.0, articolo 17 (in inglese)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "Agenzia esecutiva europea per la ricerca: come dare visibilità ai finanziamenti UE (in inglese)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "I beneficiari di Orizzonte Europa devono poter dimostrare il miglior rapporto qualità/prezzo o il prezzo più basso, e l’assenza di conflitti di interessi. Gli acquirenti pubblici devono rispettare anche il proprio diritto nazionale degli appalti.",
    sources: [
      { label: "Convenzione di sovvenzione UE commentata (Annotated Grant Agreement) v3.0, novembre 2026 (in inglese)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. The last sentence is only in the translations. */
export const legalDisclaimer =
  "Siamo uno studio web, non uno studio legale. Verificate gli aspetti giuridici con il vostro ufficio acquisti, legale o per la protezione dei dati. Le norme nazionali citate qui sono tedesche: nel vostro paese possono valerne altre.";
