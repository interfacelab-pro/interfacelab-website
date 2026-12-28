import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Projectwebsite voor Horizon Europe: regels en checklist",
    description: "Wat de subsidieovereenkomst van Horizon Europe eist: EU-embleem, financieringsverklaring, disclaimer, en wat u beslist voordat de subsidie afloopt.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "Wat heeft een projectwebsite voor Horizon Europe nodig?",
  shortAnswer: "Het EU-embleem met de financieringsverklaring, en de disclaimer uit artikel 17.3 van uw subsidieovereenkomst. Er is geen algemene regel dat elk project een eigen website nodig heeft, maar het kan zijn dat uw werkplan er een toezegt. Dan is dat bindend.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Is een projectwebsite verplicht?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Open bijlage 1 van uw subsidieovereenkomst en zoek op “website”. Staat die er als deliverable in, dan gelden de datum en de inhoud die daar zijn vastgelegd." },
      ],
    },
    {
      id: "must-show",
      title: "Wat moet de website tonen?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Zichtbaarheidsregels voor de website",
          head: ["Element", "Regel"],
          rows: [
            ["EU-embleem", "Minstens even opvallend als de andere logo’s. Verander het niet en voeg het niet samen met een ander logo."],
            ["Grootte", "Minstens 1 cm hoog, volgens de richtsnoeren voor het embleem"],
            ["Financieringsverklaring", "Naast het embleem, voluit geschreven"],
            ["Disclaimer", "De tekst van artikel 17.3, met de naam van uw subsidieverlenende autoriteit"],
            ["Andere EU-logo’s", "Alleen het embleem mag de steun van de EU tonen. Sommige programma’s en gemeenschappelijke ondernemingen eisen daarnaast hun eigen logo."],
          ],
        },
        { type: "p", text: "Wij raden aan dit in de voettekst van elke pagina te zetten, omdat veel bezoekers de startpagina nooit zien. Worden deze regels niet nageleefd, dan kan de subsidie worden verlaagd." },
      ],
    },
    {
      id: "content",
      title: "Wat zet u erop?",
      body: [
        { type: "p", text: "De subsidieovereenkomst vraagt om informatie die meerdere doelgroepen bereikt, ook het brede publiek. Ze schrijft geen pagina’s voor. Dit zouden wij voor een kleine website plannen:" },
        {
          type: "list",
          items: [
            "Het doel van het project in gewone taal, in drie zinnen",
            "Partners, met links",
            "Resultaten en publicaties, met een link naar de repository",
            "Nieuws en evenementen",
            "Een contactpersoon die antwoordt",
            "Nummer van de subsidieovereenkomst, embleem, verklaring en disclaimer",
            "Colofon, privacypagina en, waar de wet dat eist, een toegankelijkheidsverklaring",
          ],
        },
        { type: "p", text: "Voor het publiceren van resultaten geldt een eigen regel: laat het de andere partners minstens 15 dagen van tevoren weten, tenzij uw consortium iets anders heeft afgesproken." },
        { type: "p", text: ["Welke eisen aan toegankelijkheid gelden, hangt af van wie de website beheert. Lees ", { label: "welke regels gelden", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "Hoelang moet de website online blijven?",
      body: [
        { type: "p", text: "De toelichting van de EU bij de subsidieovereenkomst noemt geen algemeen aantal jaren. Er staat wel in dat de projectwebsite na afloop van het project online kan blijven, als dat vereist is. Kijk in bijlage 1 en in uw oproep." },
        { type: "p", text: "Beslis drie dingen zolang er nog budget is: wie het domein betaalt, wie updates installeert en wie de website mag uitzetten. Een eenvoudige website kan worden omgezet in statische pagina’s die weinig onderhoud vragen." },
      ],
    },
    {
      id: "cost",
      title: "Kan de subsidie dit betalen?",
      body: [
        { type: "p", text: "Communicatie hoort bij het project, dus de kosten ervan kunnen onder de gebruikelijke voorwaarden subsidiabel zijn. De website is een aankoop of een uitbesteding, afhankelijk van de omschrijving in bijlage 1. Vraag het uw projectbureau voordat u bestelt." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Bedragen vindt u in de gids over ", { label: "wat een website voor een onderzoeksproject kost", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Modelsubsidieovereenkomst Horizon Europe v1.2, juni 2026, artikel 17 en bijlage 5 (in het Engels)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Europese Commissie: gebruik van het EU-embleem, richtsnoeren voor ontvangers van EU-financiering (pdf, in het Engels)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Europese Commissie: communicatie en zichtbaarheid van de EU (in het Engels)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Europees Uitvoerend Agentschap onderzoek: EU-financiering vermelden (in het Engels)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Een website voor uw project",
    text: "Vaste vanafprijzen, inclusief overdracht.",
    link: { label: "Aanbod en prijzen", href: "/pricing" },
  },
};
