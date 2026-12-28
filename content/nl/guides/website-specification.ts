import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Programma van eisen voor een onderzoekswebsite",
    description: "Tien punten voor het programma van eisen (in Duitsland: Leistungsbeschreibung) van een onderzoekswebsite, met zinnen om over te nemen en aan te passen.",
    path: "/guides/website-specification",
  },
  title: "Programma van eisen voor een onderzoekswebsite",
  shortAnswer: "Voor een kleine website zijn twee tot vier pagina’s genoeg. Beschrijf het doel, de paginatypen, de vaste eisen en wat u controleert voordat u betaalt. Laat de technische oplossing aan de leverancier over, tenzij uw IT-afdeling er een heeft voorgeschreven.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Waarom ook voor een kleine website?",
      body: [
        { type: "p", text: "Zonder programma van eisen bieden drie leveranciers drie verschillende websites aan. U kunt de prijzen niet vergelijken, en inkoop stuurt het dossier misschien terug." },
        { type: "p", text: "Duitse instellingen noemen dit document een Leistungsbeschreibung. De zinnen tussen aanhalingstekens hieronder zijn voorbeelden. Neem ze over en verander wat niet past." },
      ],
    },
    {
      id: "purpose",
      title: "1. Doel en lezers",
      body: [
        { type: "p", text: "Beschrijf het project in twee zinnen en noem daarna de lezers in volgorde van belang. Aan “iedereen die belangstelling heeft voor ons onderzoek” heeft een ontwerper niets." },
        { type: "note", text: "“De website informeert ziekenhuizen over de studie en geeft partners een plek om resultaten te publiceren. De belangrijkste lezers zijn zorgmedewerkers in ziekenhuizen. Journalisten en de subsidieverstrekker komen op de tweede plaats.”" },
      ],
    },
    {
      id: "content",
      title: "2. Paginatypen en content",
      body: [
        { type: "p", text: "Noem de paginatypen, bijvoorbeeld startpagina, nieuwsbericht, evenement, persoon, publicatie en gewone tekst. Vermeld ook hoeveel berichten u in het eerste jaar verwacht, wie teksten en beelden levert, en in welke talen." },
        { type: "note", text: "“De website is in het Engels en het Duits. De opdrachtgever levert alle teksten in beide talen. De leverancier voert de eerste 20 pagina’s in.”" },
      ],
    },
    {
      id: "editing",
      title: "3. Redactie",
      body: [
        { type: "p", text: "Vermeld hoeveel mensen de website bewerken, hoe vaak, en wat zij moeten kunnen wijzigen. Ondersteunt uw IT-afdeling maar één systeem, noem dat dan hier. Deze eis kan veel leveranciers uitsluiten, dus ga na of de regel echt bestaat." },
      ],
    },
    {
      id: "data",
      title: "4. Hosting en persoonsgegevens",
      body: [
        { type: "p", text: "Praat met uw functionaris voor gegevensbescherming voordat u dit deel schrijft. Vraag waar gegevens mogen staan en welke externe diensten zijn toegestaan." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "“De website wordt in de EU gehost. De website laadt geen lettertypen, scripts, kaarten of video’s van derden voordat de bezoeker toestemming geeft. De offerte vermeldt elke aanbieder die persoonsgegevens verwerkt, met de locatie.”" },
      ],
    },
    {
      id: "accessibility",
      title: "5. Toegankelijkheid",
      body: [
        { type: "p", text: "Noem een norm, een niveau en een test. De zin “De website moet toegankelijk zijn” kan niemand controleren." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Vermeld ook wie test. Een test door de leverancier en een audit door een derde verschillen in prijs en in gewicht. Meer hierover: ", { label: "welke toegankelijkheidsregels gelden voor een onderzoekswebsite", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "“De website voldoet aan de webeisen van EN 301 549 v3.2.1 en aan WCAG 2.2, niveau AA. De leverancier test met toetsenbord, schermlezer en een automatisch testprogramma, en levert een rapport met datum en open punten.”" },
      ],
    },
    {
      id: "funder",
      title: "6. Eisen van de subsidieverstrekker",
      body: [
        { type: "p", text: "Neem de exacte regels voor tekst en logo over uit uw subsidieovereenkomst. Partners herinneren zich vaak een oudere versie." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Data",
      body: [
        { type: "p", text: "Noem de datum waarop de website online moet zijn, en de reden. Reken dan terug. Zet ook uw eigen goedkeuringen in de planning, want die kunnen langer duren dan het ontwerp." },
        { type: "note", text: "“De website moet op 30 juni online zijn, omdat er dan een rapportage aan de subsidieverstrekker moet worden ingediend. De opdrachtgever reageert binnen tien werkdagen op ontwerpen.”" },
      ],
    },
    {
      id: "acceptance",
      title: "8. Acceptatie en betaling",
      body: [
        { type: "p", text: "Leg vast wat u controleert voordat u het werk accepteert. Dat behoedt beide partijen aan het einde voor een discussie over smaak. Bijvoorbeeld:" },
        {
          type: "list",
          items: [
            "Alle afgesproken paginatypen werken op telefoon en computer.",
            "Twee van uw redacteuren hebben zonder hulp een pagina gepubliceerd.",
            "Het toegankelijkheidsrapport is geleverd, en over de open punten zijn afspraken gemaakt.",
            "Zolang de bezoeker geen toestemming heeft gegeven, maakt de website geen verbinding met derden.",
          ],
        },
        { type: "p", text: "Koppel elke betaling aan een onderdeel dat u hebt geaccepteerd." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Wie host de website na het project?",
      body: [
        { type: "p", text: "Beslis dit nu en leg het vast. Vermeld hoelang de website online moet blijven en wie verantwoordelijk is als het projectteam niet meer bestaat. Vraag voor hosting en onderhoud een aparte prijs per jaar." },
        { type: "note", text: "“De website blijft na het einde van het project vijf jaar online. De offerte vermeldt de jaarlijkse kosten van hosting, updates en back-ups.”" },
      ],
    },
    {
      id: "handover",
      title: "10. Rechten en overdracht",
      body: [
        { type: "p", text: "Noem wat u wilt ontvangen: broncode, ontwerpbestanden, toegang tot alle accounts en schriftelijke instructies. Zet domein en hosting vanaf de eerste dag op naam van uw organisatie." },
        { type: "note", text: "“Met de laatste betaling krijgt de opdrachtgever alle rechten op de code en het ontwerp die voor deze opdracht zijn gemaakt. Een andere leverancier moet het werk met de geleverde documenten kunnen voortzetten.”" },
      ],
    },
    {
      id: "compare",
      title: "Hoe vergelijken we de offertes?",
      body: [
        { type: "p", text: ["Leg de criteria vast voordat de offertes binnenkomen. Twee gepubliceerde aanvragen laten zien hoe projecten dat doen. Bij het ", { label: "ZOE Institute (pdf, in het Engels)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " telde de prijs voor 40% mee, ervaring en technische achtergrond voor 30%, en ervaring met publieke of EU-projecten, taal en een inclusief, drempelvrij ontwerp elk voor 10%. ", { label: "OPERAS (pdf, in het Engels)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " gaf 30 punten voor de prijs en telkens 14 voor toegankelijkheid, ontwerp en het uitvoeringsplan."] },
        { type: "p", text: ["Voor een kleine opdracht kan een tabel met prijs, ontbrekende posten en open vragen genoeg zijn. Uw inkoopafdeling weet welke vorm nodig is. Over het budget zelf leest u meer in de gids over ", { label: "wat een website voor een onderzoeksproject kost", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: aankondiging van een opdracht, 2025 (pdf, in het Engels)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: offerteaanvraag, juni 2026 (pdf, in het Engels)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Onze antwoorden op deze punten",
    text: "Hosting, persoonsgegevens, toegankelijkheid en overdracht bij Interface Lab, op één pagina.",
    link: { label: "Voor inkoop en gegevensbescherming", href: "/procurement" },
  },
};
