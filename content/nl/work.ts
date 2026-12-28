import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { links, prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Onze werkwijze",
  description:
    project?.work.description ??
    "Hoe Interface Lab een onderzoekswebsite plant: geen analysetools, geen verbindingen met derden en vijf vragen die vóór het eerste ontwerp zijn beantwoord.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Onze werkwijze",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Op deze website kunt u die zelf controleren." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Vier keuzes die we hier hebben gemaakt",
    labels: { question: "Vraag", choice: "Keuze", reason: "Reden" },
    items: [
      {
        question: "Tellen we bezoekers?",
        choice: "Geen analysetools",
        reason: "Zonder tracking is er geen cookiebanner nodig. De prijs daarvan is dat we alleen globale bezoekcijfers zien, en niet wat mensen op een pagina doen.",
      },
      {
        question: "Waar komen lettertypen en beelden vandaan?",
        choice: "Van ons eigen adres",
        reason: "Ze komen van interfacelab.pro, net als de pagina zelf, en uw browser maakt alleen contact met onze hostingprovider. Zo valt er minder uit te leggen aan een functionaris voor gegevensbescherming. Open de ontwikkelaarstools van uw browser en controleer het.",
      },
      {
        question: "Hoe werkt het contactformulier?",
        choice: "Via uw mailprogramma",
        reason: "Het formulier schrijft een e-mail die u zelf verstuurt. Dat is minder handig dan een gewoon formulier, maar er gaan geen formuliergegevens via onze website.",
      },
      {
        question: "Wat kan inkoop archiveren?",
        choice: "Een pagina die als document wordt afgedrukt",
        reason: "Op papier blijven de vragen, tabellen en datum van de pagina voor inkoop behouden.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Vragen die we beantwoorden zolang wijzigen weinig kost",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Onze kant en die van u. Vijf vragen zijn beantwoord vóór het eerste ontwerp.",
    items: [
      { title: "Wie geeft akkoord?", text: "We leggen vast welke afdeling waarover beslist. In onderzoeksorganisaties kunnen meer mensen nee zeggen." },
      { title: "Wie werkt de website bij?", text: "Het aantal redacteuren en hun ervaring bepalen welk CMS past." },
      { title: "Waar mogen gegevens staan?", text: "Een videospeler die door gegevensbescherming wordt afgekeurd, hoort nooit in het ontwerp te komen." },
      { title: "Wanneer is het af?", text: "Beide partijen toetsen aan dezelfde schriftelijke lijst." },
      { title: "Wie is over vijf jaar verantwoordelijk?", text: "Iemand betaalt het domein en installeert de updates. Die rol willen we in het overdrachtsdocument hebben." },
    ],
  },

  closing: {
    title: "Zie op uw eigen website hoe we werken",
    text: `Begin met een technische beoordeling voor ${prices.review} exclusief btw. U houdt er een geordende lijst met verbeteringen aan over.`,
    action: { label: "Beoordeling aanvragen", href: "/contact?offer=technical-review#form" },
    secondary: { label: "Over de beoordeling", href: "/pricing#technical-review" },
  },
};
