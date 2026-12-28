import type { LegalFact } from "../en/types";

/**
 * EVERY legal claim on the site lives here. Correct it once and all pages follow.
 * Other files must use `legal.<key>.text` and must not restate thresholds or versions.
 */
const checked = "2026-12-25";

export const legal = {
  /* Purchasing */
  federalDirectAward: {
    text: "Desde el 1 de julio de 2026, los organismos federales alemanes pueden adjudicar directamente contratos de servicios de hasta 50.000\u00a0€ sin IVA. Deben procurar alternar entre proveedores.",
    sources: [
      { label: "§ 55 BHO (Código Presupuestario Federal alemán, en alemán)", href: "https://www.gesetze-im-internet.de/bho/__55.html" },
      { label: "Gobierno Federal alemán, sobre la contratación pública (en alemán)", href: "https://www.bundesregierung.de/breg-de/aktuelles/oeffentliche-vergabe-2376854" },
    ],
    checked,
  },
  grantRecipients: {
    text: "Quien recibe una subvención federal alemana a la que se aplican las normas de contratación UVgO puede encargar directamente servicios de hasta 15.000\u00a0€ sin IVA, hasta finales de 2027. Siguen vigentes los principios de eficiencia y economía, y decide la resolución de concesión.",
    sources: [
      { label: "EXIST: normas de contratación para beneficiarios de subvenciones, agosto de 2026 (PDF, en alemán)", href: "https://exist.de/wp-content/uploads/2026/08/20260828_Hanreichung-Vergabe.pdf" },
      { label: "BIBB: límites de importe para beneficiarios de subvenciones, julio de 2026 (PDF, en alemán)", href: "https://www.bibb.de/system/external_service_provider/2026-07-22%20Information%20%c3%bcber%20Wertgrenzen%20.pdf" },
    ],
    checked: "2026-12-28",
  },
  stateBodies: {
    text: "Para los organismos regionales y municipales de Alemania decide la ley de su estado federado. Las normas y los límites varían de un estado a otro.",
    sources: [
      { label: "Bundestag alemán, servicio de investigación: límites de la adjudicación directa en la práctica federal y regional, marzo de 2026 (PDF, en alemán)", href: "https://www.bundestag.de/resource/blob/1170342/WD-7-015-26.pdf" },
    ],
    checked,
  },
  startingPricesAndLimits: {
    text: "Nuestros tres precios de partida están por debajo de ambos importes, 50.000\u00a0€ y 15.000\u00a0€. Su servicio de contratación decide qué norma se le aplica y si quiere varias ofertas.",
    sources: [],
    checked,
  },
  advancePayment: {
    text: "La legislación presupuestaria federal alemana solo permite pagar antes de la prestación cuando es habitual o lo justifican circunstancias especiales.",
    sources: [{ label: "§ 56 BHO (Código Presupuestario Federal alemán, en alemán)", href: "https://www.gesetze-im-internet.de/bho/__56.html" }],
    checked,
  },

  /* Accessibility */
  wcagReference: {
    text: "Desarrollamos según las WCAG 2.2 AA. La referencia legal vigente, la norma EN 301 549 v3.2.1, utiliza las WCAG 2.1 AA.",
    sources: [
      { label: "Comisión Europea: Directiva sobre accesibilidad web, normas y armonización (en inglés)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagLegalVersion: {
    text: "Para los sitios web del sector público en la UE, la referencia legal es la norma EN 301 549 en su versión 3.2.1. Para las páginas web utiliza las WCAG 2.1, niveles A y AA.",
    sources: [
      { label: "Comisión Europea: Directiva sobre accesibilidad web, normas y armonización (en inglés)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  bitvVersion: {
    text: "El reglamento alemán BITV 2.0 no menciona ninguna versión de las WCAG. Remite a las normas armonizadas.",
    sources: [{ label: "BITV 2.0 (en alemán)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  enMoreThanWcag: {
    text: "La norma EN 301 549 contiene requisitos que van más allá de las WCAG. Cumplir solo las WCAG no otorga la presunción legal de conformidad.",
    sources: [
      { label: "Comisión Europea: Directiva sobre accesibilidad web, normas y armonización (en inglés)", href: "https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation" },
    ],
    checked,
  },
  wcagNext: {
    text: "Existe una versión más reciente, la EN 301 549 v4.1.1, que utiliza las WCAG 2.2. A 25 de diciembre de 2026 no hemos encontrado ninguna mención de ella en el Diario Oficial de la UE, por lo que la versión 3.2.1 sigue siendo la referencia.",
    sources: [
      { label: "Deque, sobre la EN 301 549 v4.1.1 (en inglés)", href: "https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/" },
      { label: "DWT, sobre la norma actualizada, septiembre de 2026 (en inglés)", href: "https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update" },
    ],
    checked,
  },
  whoIsCovered: {
    text: "Las normas se aplican a los organismos del sector público, incluidas muchas organizaciones financiadas o controladas mayoritariamente por el Estado. Por este motivo, pueden afectar también a un instituto de investigación de derecho privado.",
    sources: [
      { label: "§ 12 BGG (definición federal alemana de organismo público, en alemán)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  ngoExclusion: {
    text: "La Directiva de la UE excluye a las organizaciones no gubernamentales que no prestan servicios esenciales para el público ni servicios destinados a las personas con discapacidad.",
    sources: [{ label: "Directiva (UE) 2016/2102, artículo 1 (en inglés)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L2102" }],
    checked,
  },
  statementDuties: {
    text: "Los organismos federales alemanes deben enlazar una declaración de accesibilidad desde todas las páginas, actualizarla cada año y tras cada cambio importante, e indicar quién ha realizado la evaluación. También deben ofrecer un canal electrónico para comunicar problemas, responder en el plazo de un mes e indicar el órgano de conciliación.",
    sources: [
      { label: "BITV 2.0 (en alemán)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" },
      { label: "BGG, §§ 12a y 12b (en alemán)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" },
    ],
    checked,
  },
  signLanguage: {
    text: "Los organismos federales alemanes deben ofrecer además, en la página de inicio, explicaciones en lengua de signos alemana y en lectura fácil (Leichte Sprache). Estas tratan los contenidos principales, la navegación, la declaración de accesibilidad y dónde encontrar más contenidos de este tipo. No es necesario traducir todo el sitio web.",
    sources: [{ label: "BITV 2.0, § 4 (en alemán)", href: "https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html" }],
    checked,
  },
  accessibilityInProcurement: {
    text: "Los organismos federales alemanes deben tener en cuenta la accesibilidad al planificar y contratar un sitio web, antes de que empiece el desarrollo.",
    sources: [{ label: "BGG, §§ 12a y 12b (en alemán)", href: "https://www.gesetze-im-internet.de/bgg/BJNR146800002.html" }],
    checked,
  },
  bfsg: {
    text: "El Acta Europea de Accesibilidad, en Alemania la BFSG, se aplica a determinados productos y servicios para consumidores, como las tiendas en línea y la banca. Es una ley distinta de las normas del sector público.",
    sources: [{ label: "§ 1 BFSG (en alemán)", href: "https://www.gesetze-im-internet.de/bfsg/BJNR297010021.html" }],
    checked,
  },

  /* Data protection */
  cookieConsent: {
    text: "En Alemania, guardar o leer información en el dispositivo de un visitante requiere su consentimiento, salvo que sea estrictamente necesario para el servicio que ha solicitado.",
    sources: [{ label: "§ 25 TDDDG (en alemán)", href: "https://www.gesetze-im-internet.de/ttdsg/__25.html" }],
    checked,
  },
  processorContract: {
    text: "Cuando un proveedor trata datos personales por cuenta de una entidad, el artículo 28 del RGPD exige un contrato de encargo del tratamiento (en alemán, Auftragsverarbeitungsvertrag o AV-Vertrag).",
    sources: [{ label: "RGPD, artículo 28 (en inglés)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" }],
    checked,
  },

  /* EU funding */
  horizonWebsite: {
    text: "No hemos encontrado ninguna norma general de Horizonte Europa que obligue a cada proyecto a tener su propio sitio web. Los beneficiarios deben presentar y actualizar un plan de difusión, explotación y comunicación. Un sitio web es una forma de llevarlo a cabo, y puede que su propio plan de trabajo prevea uno.",
    sources: [
      { label: "Acuerdo de subvención anotado de la UE (AGA) v3.0, noviembre de 2026 (PDF, en inglés)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
  euEmblem: {
    text: "Los proyectos financiados por la UE deben mostrar el emblema de la UE con la declaración de financiación, «Financiado por la Unión Europea» o «Cofinanciado por la Unión Europea». El acuerdo de subvención exige además un descargo de responsabilidad. Copie el texto exacto del artículo 17.3 de su acuerdo.",
    sources: [
      { label: "Acuerdo de subvención anotado de la UE (AGA) v3.0, artículo 17 (PDF, en inglés)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
      { label: "Agencia Ejecutiva Europea de Investigación: cómo mencionar la financiación de la UE (en inglés)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
    ],
    checked,
  },
  bestValue: {
    text: "Los beneficiarios de Horizonte Europa deben poder demostrar la mejor relación calidad-precio o el precio más bajo, y que no hubo conflicto de intereses. Los compradores públicos deben cumplir además su legislación nacional de contratación.",
    sources: [
      { label: "Acuerdo de subvención anotado de la UE (AGA) v3.0, noviembre de 2026 (PDF, en inglés)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/guidance/aga_en.pdf" },
    ],
    checked,
  },
} satisfies Record<string, LegalFact>;

/** Shown wherever legal facts appear. */
export const legalDisclaimer =
  "Somos un estudio web, no un despacho de abogados. Consulte las cuestiones jurídicas con su propio servicio de contratación, de protección de datos o jurídico. Las normas nacionales citadas aquí son alemanas; en su país pueden aplicarse otras.";
