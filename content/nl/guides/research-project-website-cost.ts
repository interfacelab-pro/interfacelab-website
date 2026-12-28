import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "Wat kost een website voor een onderzoeksproject?",
    description: "Gepubliceerde budgetten van €\u00a0700 tot €\u00a054.621, wat de prijs bepaalt, een berekening over drie jaar en kosten die vaak worden vergeten.",
    path: "/guides/research-project-website-cost",
  },
  title: "Wat kost een website voor een onderzoeksproject?",
  shortAnswer: `Gepubliceerde bedragen lopen van €\u00a0700 voor een kant-en-klare website tot meer dan €\u00a050.000 voor een website met een database. Projectwebsites van Interface Lab kosten vanaf ${prices.project} exclusief btw. Reken ook op de jaren na de lancering: hosting en ons kleinste onderhoudscontract kosten samen ongeveer €\u00a01.300 per jaar.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "Wat betalen anderen?",
      body: [
        { type: "p", text: "Weinig bureaus publiceren prijzen. In december 2026 lazen we de websites van elf leveranciers die in Europa voor onderzoek en overheid werken. Slechts één noemde bedragen op de pagina die we lazen. Aanbestedingen zijn een betere bron, omdat publieke opdrachtgevers vaak een budget vermelden." },
        {
          type: "table",
          caption: "Gepubliceerde prijzen en budgetten, 2025 en 2026",
          head: ["Wat werd aangeboden of gekocht", "Bedrag"],
          rows: [
            ["Kant-en-klare projectwebsite van een gespecialiseerde leverancier", "€\u00a0700 of €\u00a01.500, plus €\u00a015 per maand"],
            ["Onze Projectwebsite", `vanaf ${prices.project} exclusief btw`],
            ["Herontwerp en uitbreiding van drie Drupal-platforms, OPERAS, Brussel, 2026", "circa €\u00a045.000 exclusief btw"],
            ["Uitbreiding van een projectwebsite in WordPress met een database, ZOE Institute, Keulen, 2025", "€\u00a054.621,85 exclusief btw"],
          ],
        },
        { type: "p", text: "Voor deze bedragen krijgt men heel verschillende dingen. Ze tonen dus een bandbreedte, geen gemiddelde. Kleine rechtstreekse opdrachten worden zelden gepubliceerd. We vonden er nauwelijks openbare gegevens over." },
      ],
    },
    {
      id: "drivers",
      title: "Wat maakt een website duurder?",
      body: [
        { type: "p", text: "Het aantal pagina’s telt minder dan de meeste mensen denken. Twintig publicatiepagina’s met dezelfde opmaak zijn snel gebouwd. Vier pagina’s met vier soorten opmaak niet." },
        {
          type: "list",
          items: [
            "Paginatypen: elke nieuwe opmaak wordt ontworpen, gebouwd en getest.",
            "Talen: elke taal geeft extra werk in het CMS, de menu’s en de tests. Vraag of vertaling is inbegrepen.",
            "Huisstijl: heeft het project geen logo, dan moet iemand er een ontwerpen en het consortium ermee laten instemmen.",
            "Functies: logins, databases en inzendingen vragen om beveiliging en latere ondersteuning.",
            "Oude content: 300 nieuwsberichten met de hand overzetten kan langer duren dan de website bouwen.",
            "Goedkeuringen: drie rondes opmerkingen van acht partners kosten wel degelijk uren.",
          ],
        },
        { type: "p", text: "Het laatste punt hebt u zelf in de hand. Wijs één persoon aan die opmerkingen verzamelt en het laatste woord heeft." },
      ],
    },
    {
      id: "three-years",
      title: "Wat kost het over drie jaar?",
      body: [
        { type: "p", text: "De bouw betaalt u één keer. Updates en kleine wijzigingen komen elk jaar terug. Hier staat één website met drie vormen van onderhoud, met onze eigen prijzen." },
        {
          type: "table",
          caption: "Projectwebsite over drie jaar, exclusief btw en zonder kosten voor hosting, domein en CMS",
          head: ["Post", "Care", "Losse opdrachten", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x €99 = €1,188; 16 x €85 = €1,360; 12 x €500 = €6,000. */
          rows: [
            ["Website", "€\u00a04.500", "€\u00a04.500", "€\u00a04.500"],
            ["Eerste jaar", "€\u00a01.188", "€\u00a01.360", "€\u00a06.000"],
            ["Tweede jaar", "€\u00a01.188", "€\u00a01.360", "€\u00a06.000"],
            ["Derde jaar", "€\u00a01.188", "€\u00a01.360", "€\u00a06.000"],
            ["Totaal", "€\u00a08.064", "€\u00a08.580", "€\u00a022.500"],
          ],
        },
        { type: "p", text: "Care omvat updates, controles en drie uur kleine wijzigingen per jaar. Care Plus kost vanaf €\u00a0500 per maand en omvat elke maand vier uur werk. Het past dus bij een website die blijft veranderen. De bedragen voor losse opdrachten gaan uit van 16 uur per jaar à €\u00a085. Dat aantal is een voorbeeld. Bij losse opdrachten houdt niemand de website tussentijds in de gaten, dus uw eigen team moet problemen opmerken." },
        { type: "p", text: "Standaardhosting in Duitsland en een domein kosten ongeveer €\u00a0105 per jaar. Het CMS heeft een eigen prijs. Sanity is bijvoorbeeld gratis of kost, met vier redacteuren in het betaalde abonnement, $\u00a0720 per jaar." },
        { type: "p", text: "Vraag elke leverancier naar de jaarlijkse kosten. Een offerte met alleen de bouw is onvolledig." },
      ],
    },
    {
      id: "after-the-grant",
      title: "Wat loopt door na de subsidie?",
      body: [
        { type: "p", text: "Hosting, domein, licenties en updates lopen door zolang de website online is. Vraag uw subsidieverstrekker op tijd of kosten na het einde van de subsidie worden vergoed. Is dat niet zo, beslis dan welke partner ze overneemt." },
        { type: "p", text: ["Sommige instellingen stellen dit als voorwaarde. De ", { label: "Universiteit Kassel (in het Duits)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " staat websites van externe bureaus alleen toe in gemotiveerde uitzonderingsgevallen. Hosting, onderhoud en beveiliging moeten dan voor de hele levensduur van de website gefinancierd zijn."] },
        { type: "h3", text: "Kosten die vaak in het budget ontbreken" },
        {
          type: "list",
          items: [
            "Foto’s, video en betaalde lettertypen",
            "Licentiekosten voor het CMS",
            "Een onafhankelijke toegankelijkheidsaudit, als uw instelling daarom vraagt",
            "Video’s in gebarentaal en teksten in vereenvoudigd Duits (Leichte Sprache), als u een Duitse federale overheidsinstantie bent",
            "Uw eigen tijd, vooral om teksten van partners te verzamelen",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Heeft een Horizon Europe-project een eigen website nodig?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Stel nog twee vragen. Biedt uw universiteit of instituut projectpagina’s aan? Hebben de partners een neutraal adres nodig dat van geen van hen is? Als een pagina op een bestaande website volstaat, bespaart dat elk jaar geld." },
        { type: "p", text: ["Wat zo’n website moet tonen: ", { label: "regels en checklist voor Horizon Europe", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Kunnen we bestellen zonder aanbesteding?",
      body: [
        { type: "p", text: "Dat hangt af van wie u bent en welk recht geldt. Vraag het uw inkoopafdeling voordat u offertes aanvraagt. In Duitsland verschillen de grensbedragen:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "Hoe onderbouwen we de prijs?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Stuur een kort ", { label: "programma van eisen", href: "/guides/website-specification" }, " naar meerdere leveranciers en vraag elk van hen om dezelfde posten: ontwerp, bouw, toegankelijkheidstests, training en overdracht, jaarlijkse kosten en een uurtarief voor wijzigingen."] },
        { type: "p", text: "Bewaar de offertes, met één alinea over waarom u de leverancier hebt gekozen. Is een offerte veel goedkoper, kijk dan eerst wat er ontbreekt voordat u totalen vergelijkt." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: aankondiging van een opdracht, 2025 (pdf, in het Engels)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: offerteaanvraag, juni 2026 (pdf, in het Engels)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Universiteit Kassel: beleid voor externe websites (in het Duits)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Onze eigen prijzen",
    text: "Drie vanafprijzen, en wat niet is inbegrepen.",
    link: { label: "Aanbod en prijzen", href: "/pricing" },
  },
};
