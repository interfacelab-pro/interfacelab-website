import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Od 1 lipca 2026 r. niemieckie instytucje federalne mogą bezpośrednio udzielać zamówień na usługi o wartości do 50 000 € netto. Powinny przy tym zmieniać wykonawców.",
    sources: [
      { label: "§ 55 BHO, niemiecka federalna ustawa budżetowa (po niemiecku)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Rząd Federalny Niemiec o zamówieniach publicznych (po niemiecku)", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Jeśli otrzymują Państwo niemiecką dotację federalną, do której stosuje się zasady udzielania zamówień UVgO, do końca 2027 r. mogą Państwo bezpośrednio zamawiać usługi o wartości do 15 000 € netto. Nadal obowiązuje zasada gospodarności i oszczędności, a rozstrzyga decyzja o przyznaniu dotacji.",
    sources: [
      { label: "EXIST: zasady udzielania zamówień dla beneficjentów dotacji, sierpień 2026 (PDF, po niemiecku)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: progi kwotowe dla beneficjentów dotacji, lipiec 2026 (PDF, po niemiecku)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "W przypadku niemieckich instytucji krajów związkowych i gmin rozstrzyga prawo danego kraju związkowego. Zasady i progi różnią się między krajami związkowymi.",
    sources: [
      { label: "Bundestag, służba analiz: progi zamówień bezpośrednich w praktyce federacji i krajów związkowych, marzec 2026 (PDF, po niemiecku)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Nasze trzy ceny początkowe są niższe niż obie te kwoty, 50 000 € i 15 000 €. To Państwa dział zamówień rozstrzyga, która zasada Państwa dotyczy i czy wymaga kilku ofert.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "Niemieckie federalne prawo budżetowe dopuszcza płatność przed wykonaniem świadczenia tylko wtedy, gdy jest to powszechnie przyjęte lub uzasadnione szczególnymi okolicznościami.",
    sources: [{ label: "§ 56 BHO, niemiecka federalna ustawa budżetowa (po niemiecku)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "Budujemy strony zgodnie z WCAG 2.2 AA. Obecny prawny punkt odniesienia, norma EN 301 549 v3.2.1, stosuje WCAG 2.1 AA.",
    sources: [
      { label: "Komisja Europejska: dyrektywa w sprawie dostępności stron internetowych, normy i harmonizacja (po angielsku)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "Dla stron internetowych sektora publicznego w UE prawnym punktem odniesienia jest norma EN 301 549 w wersji 3.2.1. W odniesieniu do stron internetowych stosuje ona WCAG 2.1, poziomy A i AA.",
    sources: [
      { label: "Komisja Europejska: dyrektywa w sprawie dostępności stron internetowych, normy i harmonizacja (po angielsku)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "Niemieckie rozporządzenie BITV 2.0 samo nie wskazuje wersji WCAG. Odsyła do norm zharmonizowanych.",
    sources: [{ label: "BITV 2.0 (po niemiecku)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "Norma EN 301 549 zawiera wymagania wykraczające poza WCAG. Samo spełnienie WCAG nie daje prawnego domniemania zgodności strony.",
    sources: [
      { label: "Komisja Europejska: dyrektywa w sprawie dostępności stron internetowych, normy i harmonizacja (po angielsku)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "Istnieje nowsza wersja, EN 301 549 v4.1.1, która stosuje WCAG 2.2. Według stanu na 25 grudnia 2026 r. nie znaleźliśmy odniesienia do niej w Dzienniku Urzędowym UE, dlatego punktem odniesienia pozostaje wersja 3.2.1.",
    sources: [
      { label: "Deque o normie EN 301 549 v4.1.1 (po angielsku)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT o zaktualizowanej normie, wrzesień 2026 (po angielsku)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "Przepisy obejmują podmioty publiczne, w tym wiele organizacji, które są finansowane głównie przez państwo lub przez nie kontrolowane. Z tego powodu mogą dotyczyć także instytutu badawczego działającego na podstawie prawa prywatnego.",
    sources: [
      { label: "§ 12 BGG, niemiecka federalna definicja podmiotów publicznych (po niemiecku)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "Dyrektywa UE wyłącza organizacje pozarządowe, które nie świadczą ani usług podstawowych dla społeczności, ani usług przeznaczonych dla osób z niepełnosprawnościami.",
    sources: [{ label: "Dyrektywa (UE) 2016/2102, art. 1 (po angielsku)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Niemieckie instytucje federalne muszą umieścić na każdej podstronie link do deklaracji dostępności, aktualizować ją co roku i po każdej większej zmianie oraz podać, kto przeprowadził ocenę. Muszą też zapewnić elektroniczny kontakt do zgłaszania uwag, odpowiadać w ciągu miesiąca i wskazać organ rozjemczy.",
    sources: [
      { label: "BITV 2.0 (po niemiecku)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§ 12a i 12b (po niemiecku)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Niemieckie instytucje federalne muszą też zamieścić na stronie głównej objaśnienia w niemieckim języku migowym i w formie tekstu łatwego do czytania (Leichte Sprache). Objaśnienia dotyczą najważniejszych treści, nawigacji, deklaracji dostępności i tego, gdzie znaleźć więcej takich materiałów. Nie trzeba tłumaczyć całej strony.",
    sources: [{ label: "BITV 2.0, § 4 (po niemiecku)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Niemieckie instytucje federalne muszą uwzględnić dostępność już przy planowaniu i zamawianiu strony, zanim rozpocznie się jej wykonanie.",
    sources: [{ label: "BGG, §§ 12a i 12b (po niemiecku)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "Europejski akt o dostępności, w Niemczech wdrożony ustawą BFSG, obejmuje wymienione w nim produkty i usługi dla konsumentów, takie jak sklepy internetowe i bankowość. Jest to odrębny akt prawny, niezależny od przepisów dla sektora publicznego.",
    sources: [{ label: "§ 1 BFSG (po niemiecku)", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "W Niemczech zapisywanie lub odczytywanie informacji na urządzeniu użytkownika wymaga zgody, chyba że jest bezwzględnie konieczne do świadczenia usługi, o którą użytkownik poprosił.",
    sources: [{ label: "§ 25 TDDDG (po niemiecku)", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Gdy wykonawca przetwarza dane osobowe w Państwa imieniu, art. 28 RODO wymaga umowy powierzenia przetwarzania danych (w Niemczech: Auftragsverarbeitungsvertrag, AV-Vertrag).",
    sources: [{ label: "RODO, art. 28 (po angielsku)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "Nie znaleźliśmy ogólnej zasady programu „Horyzont Europa”, według której każdy projekt musi mieć własną stronę internetową. Beneficjenci muszą przedstawić i aktualizować plan upowszechniania i wykorzystywania rezultatów oraz komunikacji. Strona jest jednym ze sposobów realizacji tego planu, a Państwa plan prac może ją przewidywać.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, listopad 2026 (po angielsku)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "Projekty finansowane przez UE muszą umieszczać symbol UE z oświadczeniem o finansowaniu: „Finansowane przez Unię Europejską” lub „Dofinansowane przez Unię Europejską”. Umowa o udzielenie dotacji wymaga też klauzuli wyłączenia odpowiedzialności. Jej dokładną treść należy skopiować z art. 17.3 Państwa umowy.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, art. 17 (po angielsku)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "Europejska Agencja Wykonawcza ds. Badań Naukowych: jak informować o finansowaniu UE (po angielsku)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Beneficjenci programu „Horyzont Europa” muszą móc wykazać, że wybrali ofertę o najlepszej relacji jakości do ceny lub najniższą cenę i że nie było konfliktu interesów. Zamawiający publiczni muszą też przestrzegać krajowego prawa zamówień publicznych.",
    sources: [
      { label: "EU Annotated Grant Agreement v3.0, listopad 2026 (po angielsku)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. The last sentence is only in the translations. */
export const legalDisclaimer =
  "Jesteśmy studiem internetowym, a nie kancelarią prawną. Kwestie prawne prosimy sprawdzić we własnym dziale zamówień, ochrony danych lub dziale prawnym. Wymienione tu przepisy krajowe są przepisami niemieckimi, a w Państwa kraju mogą obowiązywać inne.";
