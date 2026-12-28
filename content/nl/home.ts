import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Websites voor onderzoeksprojecten | Interface Lab",
  description: `Websites voor onderzoeksprojecten en instituten, vanaf ${prices.project} excl. btw. Hosting, privacy en toegankelijkheid op één pagina voor inkoop.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Websites voor publiek gefinancierd onderzoek",
    lead: "Interface Lab ontwerpt en bouwt websites voor projecten en instituten, en beantwoordt de vragen van inkoop en gegevensbescherming.",
    price: `Vanaf ${prices.project}, exclusief btw`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Zes documenten van Interface Lab: offerte, verwerkersovereenkomst, bouw, weekverslag, toegankelijkheidsrapport en instructies.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "U hebt een lanceringsdatum. Drie afdelingen kunnen die tegenhouden.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Elk vel is één pagina van deze website. Het langste, in blauw, geeft uw drie afdelingen antwoord.",
    items: [
      {
        office: "Inkoop",
        question: "Bij wie kopen we?",
        href: "/procurement#supplier",
        answer: "Bij een Ests bedrijf, voor een vaste prijs, schriftelijk vastgelegd.",
      },
      {
        office: "Gegevensbescherming",
        question: "Waar gaan de gegevens heen?",
        href: "/procurement#data-protection",
        answer: "Naar de hostingprovider en het CMS die we samen met u kiezen. In de offerte staat waar dat is. Voor hulp van AI gaan teksten naar Anthropic, een Amerikaans bedrijf.",
      },
      {
        office: "Toegankelijkheid",
        question: "Wie test het?",
        href: "/procurement#accessibility",
        answer: "Wij, handmatig en met een testprogramma. U krijgt het rapport.",
      },
    ],
    close: { label: "Naar de pagina voor inkoop", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Drie pakketten, drie vanafprijzen",
    items: [
      { name: "Projectwebsite", price: prices.project, text: "Een website die uw team zelf kan bijwerken.", href: "/pricing#project-site" },
      { name: "Instituutswebsite", price: prices.institute, text: "Ook met huisstijl en meer talen.", href: "/pricing#institute-site" },
      { name: "Platform", price: prices.platform, text: "Ook met een login of database.", href: "/pricing#platform" },
    ],
    note: "Alle prijzen zijn exclusief btw. We kunnen een app voor Android en iOS toevoegen, met een aparte offerte.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Vijf stappen, en wat u voor elke stap aanlevert",
    steps: [
      { title: "Gesprek", fromYou: "Lanceringsdatum, en wie akkoord geeft", text: "30 minuten, gratis." },
      { title: "Offerte", fromYou: "Eén persoon die beslist", text: "een vaste prijs, de omvang en de acceptatiecriteria, schriftelijk vastgelegd." },
      { title: "Ontwerp", fromYou: "Eén lijst met opmerkingen", text: "elk paginatype, voor telefoon en computer. Verzamel eerst de opmerkingen van alle partners." },
      { title: "Bouw", fromYou: "Teksten of notities, en beeld", text: "op een afgeschermde testwebsite, met elke week een kort verslag." },
      { title: "Lancering", fromYou: "Een laatste controle", text: "u toetst de website aan de afgesproken criteria en accepteert die. Wij dragen code, toegang en instructies over." },
    ],
    fold: "Wat wij in elke stap doen",
    note: "Elke offerte bevat een planning. Die hangt af van uw content en van uw goedkeuringen.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Vier documenten die van u blijven",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Offerte", text: "Vóór uw opdracht: vaste prijs en omvang" },
      { id: "weekly-report", title: "Weekverslag", text: "Elke week: wat er is gedaan en wat er volgt" },
      { id: "accessibility-report", title: "Toegankelijkheidsrapport", text: "Bij de lancering, met de open punten" },
      { id: "instructions", title: "Instructies", text: "Bij de lancering, om de website zonder ons te beheren" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "Na de laatste betaling is de code van u. Hosting en domein staan op uw naam.",
    link: { label: "Wat als Interface Lab ermee stopt?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "Wanneer moet de website online zijn?",
    action: buttons.contact,
  },
};
