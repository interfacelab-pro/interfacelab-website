import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Toegankelijkheidsregels voor onderzoekswebsites",
    description: "Valt de website van uw project of instituut onder de wet? Welke WCAG-versie nu telt en wat een overheidsinstantie in Duitsland moet publiceren.",
    path: "/guides/website-accessibility-rules",
  },
  title: "Welke toegankelijkheidsregels gelden voor een onderzoekswebsite?",
  shortAnswer: "Dat hangt af van wie de website beheert. Een overheidsinstantie moet haar website toegankelijk maken. De referentienorm is EN 301 549, die nu WCAG 2.1 AA gebruikt. In Duitsland komen daar door federaal recht of deelstaatrecht verplichtingen bij, zoals een toegankelijkheidsverklaring. Voor een private organisatie kan toegankelijkheid toch een subsidievoorwaarde zijn.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "Geldt de wet voor ons instituut?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "Vraag in een consortium welke partner de website beheert. Een website van een openbare universiteit heeft een andere positie dan een website van een private vereniging, ook als beide hetzelfde project tonen." },
        {
          type: "table",
          caption: "Eerste oriëntatie. Uw juridische afdeling moet dit bevestigen.",
          head: ["Beheerder van de website", "Waarschijnlijke positie"],
          rows: [
            ["Openbare universiteit, instituut van een deelstaat of de federale overheid", "Regels voor overheidsinstanties gelden"],
            ["Privaatrechtelijk instituut, hoofdzakelijk door de staat gefinancierd", "Kan eronder vallen: ga financiering en zeggenschap na"],
            ["Private stichting of vereniging", "Valt er vaak niet onder: lees uw subsidievoorwaarden"],
            ["Zelfstandige spin-off uit onderzoek", "Valt meestal buiten de regels voor overheidsinstanties"],
          ],
        },
        { type: "p", text: "In Duitsland volgen federale instanties het federale recht en instanties van een deelstaat het recht van die deelstaat. Elk van de 16 deelstaten heeft eigen regels, dus neem geen tekst van een ander instituut over zonder die te controleren." },
      ],
    },
    {
      id: "version",
      title: "Welke WCAG-versie is verplicht?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Voor een nieuwe website raden we aan nu al volgens WCAG 2.2 AA te bouwen. Dat voegt enkele criteria toe, bijvoorbeeld over de grootte van klikbare elementen en over herhaalde invoer in formulieren. Noem in het contract ook de versie van EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "Wat moeten we publiceren?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "Het recht van een deelstaat kan op beide punten afwijken. Video’s in gebarentaal en teksten in vereenvoudigd Duits komen van gespecialiseerde aanbieders, dus vraag op tijd offertes aan." },
        { type: "h3", text: "Wat een toegankelijkheidsverklaring de lezer moet vertellen" },
        {
          type: "list",
          items: [
            "Voor welke website ze geldt en welke norm is gebruikt",
            "In hoeverre de website aan de norm voldoet, en welke delen niet",
            "Waarom die delen niet toegankelijk zijn, en waar een alternatief te vinden is",
            "Wanneer en door wie de website is getest",
            "Hoe men een drempel meldt, en waar men een klacht kan indienen als het antwoord niet helpt",
          ],
        },
        { type: "p", text: "De leverancier kan de testresultaten leveren. De verklaring zelf is van u, omdat uw organisatie ervoor verantwoordelijk is." },
      ],
    },
    {
      id: "order",
      title: "Wat vragen we de leverancier?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "Het is ook goedkoper. Een kleur met te weinig contrast is in een ontwerp in een minuut aangepast. Na de lancering kan dezelfde correctie elke pagina en het drukwerk raken." },
        {
          type: "list",
          ordered: true,
          items: [
            "Volgens welke norm, welke versie en welk niveau bouwt u?",
            "Welke tests doet u handmatig, en welke met een testprogramma?",
            "Wat staat er in het rapport?",
            "Wie herstelt gebreken, en op wiens kosten?",
          ],
        },
        { type: "p", text: "Automatische testprogramma’s vinden maar een deel van de problemen. Een programma kan melden dat een alternatieve tekst bij een afbeelding ontbreekt. Het kan niet melden dat de tekst niet klopt. Een mens moet de website met een toetsenbord en een schermlezer gebruiken." },
      ],
    },
    {
      id: "daily-work",
      title: "Hoe blijft de website toegankelijk?",
      body: [
        { type: "p", text: "Elk nieuw bericht kan een nieuwe drempel opwerpen. Deze gewoonten voorkomen er veel:" },
        {
          type: "list",
          items: [
            "Schrijf alternatieve teksten bij afbeeldingen die informatie bevatten, vooral bij grafieken.",
            "Gebruik koppen voor de structuur en in de juiste volgorde.",
            "Schrijf linkteksten die op zichzelf duidelijk zijn. “Jaarverslag 2026” is beter dan “hier”.",
            "Voorzie video’s van ondertiteling.",
            "Publiceer resultaten eerst als webpagina. Een pdf-bestand toegankelijk maken is apart werk.",
          ],
        },
        { type: "p", text: "Train iedereen die de website bewerkt, en herhaal dat als er nieuwe mensen komen." },
      ],
    },
    {
      id: "eaa",
      title: "Is de Europese toegankelijkheidswet hier van belang?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Een website die alleen over onderzoek informeert, is iets anders dan een webwinkel. Verkoopt uw website kaartjes, boeken of cursussen aan consumenten, vraag uw juridische afdeling dan ook naar deze wet." },
      ],
    },
    {
      id: "checklist",
      title: "Checklist",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Stel vast welke organisatie de website beheert.",
            "Vraag uw juridische afdeling schriftelijk of die organisatie onder de regels valt, en onder welke wet.",
            "Zet de norm, de versie en de tests in uw programma van eisen.",
            "Reserveer geld voor gebarentaal en vereenvoudigd Duits, als u die nodig hebt.",
            "Beslis wie de verklaring bijwerkt.",
          ],
        },
        { type: "p", text: [{ label: "Wat in het programma van eisen voor een onderzoekswebsite hoort", href: "/guides/website-specification" }] },
        { type: "note", text: legalDisclaimer },
      ],
    },
  ],
  sources: [
    ...legal.wcagLegalVersion.sources,
    ...legal.wcagNext.sources,
    ...legal.whoIsCovered.sources,
    ...legal.ngoExclusion.sources,
    ...legal.signLanguage.sources,
    ...legal.bfsg.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Hoe wij met toegankelijkheid omgaan",
    text: "Norm, tests, rapport en grenzen, geschreven voor uw afdeling toegankelijkheid.",
    link: { label: "Onze antwoorden over toegankelijkheid", href: "/procurement#accessibility" },
  },
};
