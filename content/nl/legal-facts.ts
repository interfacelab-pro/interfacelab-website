import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Sinds 1 juli 2026 mogen Duitse federale overheidsinstanties dienstverleningsopdrachten tot €\u00a050.000 exclusief btw rechtstreeks gunnen. Ze moeten in beginsel afwisselen tussen leveranciers.",
    sources: [
      { label: "§ 55 BHO (Duitse federale begrotingswet, in het Duits)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Duitse federale regering over overheidsopdrachten (in het Duits)", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Ontvangt u een Duitse federale subsidie waarvoor de aanbestedingsregels van de UVgO gelden, dan kunt u tot eind 2027 diensten tot €\u00a015.000 exclusief btw rechtstreeks bestellen. U moet nog steeds zuinig en doelmatig handelen, en uw subsidiebeschikking is doorslaggevend.",
    sources: [
      { label: "EXIST: aanbestedingsregels voor subsidieontvangers, augustus 2026 (pdf, in het Duits)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: drempelbedragen voor subsidieontvangers, juli 2026 (pdf, in het Duits)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "Voor instanties van Duitse deelstaten en gemeenten is het recht van de deelstaat bepalend. De regels en grensbedragen verschillen per deelstaat.",
    sources: [
      { label: "Duitse Bondsdag, wetenschappelijke dienst: grensbedragen voor rechtstreekse gunning in de praktijk van federale overheid en deelstaten, maart 2026 (pdf, in het Duits)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Onze drie vanafprijzen liggen onder beide bedragen, €\u00a050.000 en €\u00a015.000. Uw inkoopafdeling bepaalt welke regel voor u geldt en of er meerdere offertes nodig zijn.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "Het Duitse federale begrotingsrecht staat betaling vóór levering alleen toe als dat gebruikelijk is of door bijzondere omstandigheden gerechtvaardigd is.",
    sources: [{ label: "§ 56 BHO (Duitse federale begrotingswet, in het Duits)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "We bouwen volgens WCAG 2.2 AA. De huidige wettelijke referentie, EN 301 549 v3.2.1, gebruikt WCAG 2.1 AA.",
    sources: [
      { label: "Europese Commissie: richtlijn webtoegankelijkheid, normen en harmonisatie (in het Engels)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "Voor websites van overheidsinstanties in de EU is de norm EN 301 549, versie 3.2.1, de wettelijke referentie. Voor webpagina’s gebruikt die WCAG 2.1, niveaus A en AA.",
    sources: [
      { label: "Europese Commissie: richtlijn webtoegankelijkheid, normen en harmonisatie (in het Engels)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "De Duitse verordening BITV 2.0 noemt zelf geen WCAG-versie. Ze verwijst naar de geharmoniseerde normen.",
    sources: [{ label: "BITV 2.0 (in het Duits)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "EN 301 549 bevat eisen die verder gaan dan WCAG. Alleen aan WCAG voldoen levert niet het wettelijke vermoeden van conformiteit op.",
    sources: [
      { label: "Europese Commissie: richtlijn webtoegankelijkheid, normen en harmonisatie (in het Engels)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "Er is een nieuwere versie, EN 301 549 v4.1.1, die WCAG 2.2 gebruikt. Op 25 december 2026 vonden we daarvan geen vermelding in het Publicatieblad van de EU. Versie 3.2.1 blijft dus de referentie.",
    sources: [
      { label: "Deque over EN 301 549 v4.1.1 (in het Engels)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT over de bijgewerkte norm, september 2026 (in het Engels)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "De regels gelden voor overheidsinstanties. Daaronder vallen ook veel organisaties die hoofdzakelijk door de staat worden gefinancierd of onder toezicht van de staat staan. Om die reden kan ook een privaatrechtelijk onderzoeksinstituut eronder vallen.",
    sources: [
      { label: "§ 12 BGG (Duitse federale definitie van overheidsinstanties, in het Duits)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "De EU-richtlijn geldt niet voor ngo’s die geen diensten verstrekken die essentieel zijn voor het publiek, noch diensten die specifiek gericht zijn op personen met een beperking.",
    sources: [{ label: "Richtlijn (EU) 2016/2102, artikel 1 (in het Engels)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Duitse federale overheidsinstanties moeten vanaf elke pagina naar een toegankelijkheidsverklaring linken, die elk jaar en na elke grote wijziging bijwerken en vermelden wie de beoordeling heeft uitgevoerd. Ze moeten ook een elektronisch contactpunt voor feedback bieden, binnen één maand antwoorden en de bemiddelingsinstantie noemen.",
    sources: [
      { label: "BITV 2.0 (in het Duits)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§ 12a en 12b (in het Duits)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Duitse federale overheidsinstanties moeten op de startpagina ook uitleg geven in Duitse gebarentaal en in vereenvoudigd Duits (Leichte Sprache). Die uitleg gaat over de belangrijkste inhoud, de navigatie, de toegankelijkheidsverklaring en waar meer van zulke inhoud te vinden is. De hele website hoeft niet te worden vertaald.",
    sources: [{ label: "BITV 2.0, § 4 (in het Duits)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Duitse federale overheidsinstanties moeten al bij de planning en inkoop van een website rekening houden met toegankelijkheid, voordat de bouw begint.",
    sources: [{ label: "BGG, §§ 12a en 12b (in het Duits)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "De Europese toegankelijkheidswet (European Accessibility Act), in Duitsland de BFSG, geldt voor bepaalde producten en consumentendiensten, zoals webwinkels en bankdiensten. Ze staat los van de regels voor overheidsinstanties.",
    sources: [{ label: "§ 1 BFSG (in het Duits)", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "In Duitsland is toestemming nodig om informatie op het apparaat van een bezoeker op te slaan of uit te lezen, tenzij dat strikt noodzakelijk is voor de dienst waar de bezoeker om vraagt.",
    sources: [{ label: "§ 25 TDDDG (in het Duits)", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Verwerkt een leverancier namens u persoonsgegevens, dan is volgens artikel 28 AVG een verwerkersovereenkomst verplicht (in Duitsland: Auftragsverarbeitungsvertrag of AV-Vertrag).",
    sources: [{ label: "AVG, artikel 28 (in het Engels)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "We hebben geen algemene regel van Horizon Europe gevonden die elk project tot een eigen website verplicht. Begunstigden moeten wel een plan voor verspreiding, exploitatie en communicatie indienen en bijwerken. Een website is één manier om dat plan uit te voeren, en het kan zijn dat uw eigen werkplan er een toezegt.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, november 2026 (in het Engels)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "Door de EU gefinancierde projecten moeten het EU-embleem tonen met de financieringsverklaring “Gefinancierd door de Europese Unie” of “Medegefinancierd door de Europese Unie”. De subsidieovereenkomst eist ook een disclaimer. Neem de exacte tekst over uit artikel 17.3 van uw overeenkomst.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, artikel 17 (in het Engels)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "Europees Uitvoerend Agentschap onderzoek: EU-financiering vermelden (in het Engels)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Begunstigden van Horizon Europe moeten kunnen aantonen dat ze de beste prijs-kwaliteitverhouding of de laagste prijs hebben gekozen en dat er geen belangenconflict was. Aanbestedende diensten moeten ook hun nationale aanbestedingsrecht volgen.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, november 2026 (in het Engels)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. */
export const legalDisclaimer =
  "Wij zijn een webstudio, geen advocatenkantoor. Leg juridische punten voor aan uw eigen inkoopafdeling, functionaris voor gegevensbescherming of juridische afdeling. De nationale regels die hier worden genoemd, zijn Duitse regels, en in uw land kunnen andere regels gelden.";
