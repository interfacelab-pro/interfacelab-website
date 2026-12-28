import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Toegankelijkheidsverklaring",
  description: "Volgens welke norm interfacelab.pro is gebouwd, hoe we testen, de resultaten en bekende tekortkomingen, en hoe u een drempel meldt.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Norm",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Deze verklaring geldt voor de website ${company.domain}. We publiceren die vrijwillig.` },
    ],
  },
  {
    id: "test",
    title: "Hoe we testen",
    body: [
      { type: "p", text: "Onze test is een zelfbeoordeling, uitgevoerd met hulp van AI-tools. De test omvat alle pagina’s van de Engelse versie:" },
      {
        type: "list",
        items: [
          "bediening met alleen het toetsenbord",
          "leesvolgorde en namen van bedieningselementen, uitgelezen uit de toegankelijkheidsstructuur van de browser",
          "zoomen tot 200% en 400%, en ruimere tekstafstanden",
          "contrast van tekst, velden en focus",
          "de instelling voor minder beweging",
          "een automatisch testprogramma",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Resultaten en bekende tekortkomingen",
    body: [
      { type: "p", text: "We hebben alle pagina’s van de Engelse versie op 25 december 2026 getest in Google Chrome, op een testversie vóór de lancering, aan de hand van WCAG 2.2, niveaus A en AA. De test bracht één fout aan het licht, die we hebben hersteld: Duitse termen waren niet als Duits gemarkeerd. Het automatische testprogramma, axe-core 4.10.3, meldde geen fouten." },
      { type: "p", text: "Daarna is het ontwerp gewijzigd. Op 26 december 2026 hebben we deze controles op alle pagina’s van de Engelse versie herhaald, in dezelfde browser: het automatische testprogramma, bediening met het toetsenbord, contrast, zoomen, grotere tekst en tekstafstanden. Later die dag hebben we opnieuw gecontroleerd en vier punten hersteld: een fout in het contactformulier die niet altijd aan hulpsoftware werd gemeld, nog twee anderstalige termen die niet waren gemarkeerd, kolomnamen die in tabellen op telefoons twee keer werden voorgelezen, en een bijschrift dat in de modus met hoog contrast slecht leesbaar was." },
      { type: "p", text: "Deze punten staan open:" },
      {
        type: "list",
        items: [
          "We hebben nog niet getest met een echte schermlezer, en er heeft niemand met een beperking meegewerkt.",
          "We hebben nog niet getest in Safari, in Firefox of op echte telefoons.",
          ...(project ? [project.texts.picturesNote] : []),
          "Het contactformulier heeft een mailprogramma nodig. Hebt u dat niet, dan kunt u het e-mailadres en uw tekst kopiëren. De kopieerknoppen hebben JavaScript nodig, maar het adres staat altijd op de pagina.",
        ],
      },
      { type: "p", text: "Een test als deze kan niet elke drempel vinden. We beweren daarom niet dat deze website volledig aan de norm voldoet." },
    ],
  },
  {
    id: "report",
    title: "Een probleem melden",
    body: [
      { type: "p", text: ["Schrijf naar ", links.email, ". Vertel ons om welke pagina het gaat, wat u wilde doen en welke browser of welk hulpmiddel u gebruikt. We laten u weten wat we kunnen verhelpen, en sturen u de inhoud in een andere vorm als u die eerder nodig hebt."] },
      { type: "p", text: "Het contactformulier opent uw mailprogramma. Werkt dat niet voor u, gebruik dan rechtstreeks het e-mailadres." },
    ],
  },
  {
    id: "company",
    title: "Wie deze website publiceert",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Toegankelijkheidsverklaring",
  lead: "Werkt hier iets niet voor u, dan horen we dat graag.",
  updated: "2026-12-26",
  sections,
};
