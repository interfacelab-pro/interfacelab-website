import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Prijzen voor onderzoekswebsites: vanaf €\u00a04.500",
  description: "Projectwebsite vanaf €\u00a04.500, Instituutswebsite vanaf €\u00a07.500, Platform vanaf €\u00a012.000, excl. btw. Wat erin zit, wat extra kost en wanneer u betaalt.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Talen", project: "Eén", institute: "Meer dan één", platform: "Meer dan één" },
  { label: "Huisstijl", project: "Met uw logo", institute: "Logo en huisstijlhandboek", platform: "Uitgebreid handboek en sjablonen" },
  { label: "Zoekmachines", project: "Basis", institute: "Uitgebreid", platform: "Uitgebreid" },
  { label: "Login, database of andere systemen", project: "Niet inbegrepen", institute: "Niet inbegrepen", platform: "Volgens afspraak" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "Wat kost een projectwebsite?",
    answer: [
      { type: "p", text: `Een Projectwebsite van Interface Lab kost vanaf ${prices.project} exclusief btw. De schriftelijke offerte legt de prijs vast voor de omvang die we afspreken. Voor een latere wijziging krijgt u een prijs voordat we eraan beginnen.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Waarom geen website voor €\u00a0700?",
    answer: [
      { type: "p", text: "Past een kant-en-klaar sjabloon bij uw content, neem dat dan. Een lage prijs betekent meestal een vaste opmaak die u zelf vult." },
      { type: "p", text: "Onze prijs omvat een ontwerp voor uw project, handmatige toegankelijkheidstests met een rapport, een training voor uw redactie en een schriftelijke overdracht. Kijk of de goedkopere offerte deze vier punten noemt." },
    ],
  },
  {
    id: "university-system",
    question: "Waarom niet het systeem van onze universiteit?",
    answer: [
      { type: "p", text: "Gebruik het als het voldoet. Het kost minder, en uw IT-afdeling zorgt ervoor." },
      { type: "p", text: "Een aparte website is zinvol als meerdere partners een neutraal adres nodig hebben, als het systeem een functie mist die u nodig hebt, of als de website langer moet bestaan dan de deelname van één partner. Sommige universiteiten staan externe websites alleen bij uitzondering toe, dus vraag het eerst na." },
    ],
  },
  {
    id: "yearly-cost",
    question: "Wat zijn de jaarlijkse kosten?",
    answer: [
      { type: "p", text: "Hosting, domein, CMS en onderhoud. Een voorbeeld voor een Projectwebsite of Instituutswebsite met Sanity:" },
      {
        type: "table",
        caption: "Jaarlijkse kosten, exclusief btw, volgens de prijzen van de aanbieders in december 2026",
        head: ["Post", "Per jaar"],
        rows: [
          ["Standaardhosting in Duitsland, en een domein", "circa €\u00a0105"],
          ["CMS: Sanity, gratis abonnement", "$\u00a00"],
          ["CMS: Sanity, betaald abonnement, vier redacteuren", "$\u00a0720"],
          ["Onderhoud, Care", prices.careYear],
          ["Onderhoud, Care Plus", `vanaf ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "In het gratis abonnement van Sanity heeft iedere redacteur beheerdersrechten. Voor grotere teams raden we daarom het betaalde abonnement aan. Andere systemen en hostingproviders hebben andere prijzen. De offerte vermeldt de kosten voor uw website." },
      { type: "p", text: ["Onze gids rekent drie jaar door: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Ontwerp en bouw van websites voor onderzoeksprojecten en instituten",
  title: "Aanbod en prijzen",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Projectwebsite",
        price: prices.project,
        text: "Voor een gesubsidieerd project met nieuws, evenementen en resultaten.",
        limit: "Eén taal. Uw bestaande logo.",
        action: { label: "Vraag naar de Projectwebsite", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Instituutswebsite",
        price: prices.institute,
        text: "Voor een instituut, programma of stichting met behoefte aan een huisstijl en meer talen.",
        limit: "Logo en huisstijlhandboek inbegrepen.",
        action: { label: "Vraag naar de Instituutswebsite", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Platform",
        price: prices.platform,
        text: "Bezoekers loggen in, doorzoeken gegevens of dienen iets in.",
        limit: "Offerte na een gesprek over de omvang.",
        action: { label: "Vraag naar het Platform", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "In elk pakket",
    items: [
      "Ontwerp voor telefoon en computer",
      "Een CMS, ingericht voor uw team",
      "Schrijven, vertalen en corrigeren",
      "Overzetten van de content van uw oude website",
      "Gebouwd volgens WCAG 2.2 AA",
      "Onze eigen toegankelijkheidsaudit, met rapport",
      "Uw bestaande pdf’s toegankelijk maken",
      "Een contactformulier dat berichten naar uw mailbox stuurt",
      "Standaard geen tracking",
      "Eén vaste contactpersoon",
      "Training, code, toegang en schriftelijke instructies",
      "Gratis herstel van gebreken, minstens 30 dagen lang",
    ],
    note: "We gebruiken AI om sneller te werken. Ons team stuurt de AI aan en controleert elke tekst, en u keurt die goed. De offerte vermeldt de talen, hoeveel pagina’s we schrijven en overzetten en hoeveel pdf’s we bewerken.",
  },

  exclusions: {
    id: "exclusions",
    title: "Niet inbegrepen",
    items: [
      "Foto’s, video, betaald beeld en betaalde lettertypen",
      "Duitse gebarentaal en vereenvoudigd Duits (Leichte Sprache)",
      "Kosten voor hosting, domein en licenties",
      "Juridische teksten en juridisch advies",
      "Apps voor Android en iOS",
    ],
    note: "Hebt u iets hiervan nodig? Dan maken we een aparte offerte, of we vertellen u bij welk soort specialist u moet zijn.",
  },

  compare: {
    id: "compare",
    title: "De verschillen",
    caption: "Verschillen tussen Projectwebsite, Instituutswebsite en Platform",
    feature: "Onderdeel",
    columns: {
      project: { name: "Projectwebsite", price: `vanaf ${prices.project}` },
      institute: { name: "Instituutswebsite", price: `vanaf ${prices.institute}` },
      platform: { name: "Platform", price: `vanaf ${prices.platform}` },
    },
    rows: compareRows,
    note: "De offerte vermeldt het aantal paginatypen en talen.",
  },

  payment: {
    id: "payment",
    title: "Wanneer u betaalt",
    plans: [
      {
        title: "Publieke instellingen en gesubsidieerde projecten",
        steps: [
          { share: "40%", when: "Ontwerp geaccepteerd" },
          { share: "40%", when: "Bouw geaccepteerd" },
          { share: "20%", when: "Na de lancering" },
        ],
      },
      {
        title: "Private organisaties",
        steps: [
          { share: "30%", when: "Bij opdracht" },
          { share: "40%", when: "Ontwerp goedgekeurd" },
          { share: "30%", when: "Bij de lancering" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Betaling, gebreken en annulering", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Onderhoud, als u dat wilt",
    /** Name in the structured data. */
    name: "Onderhoud",
    plans: maintenancePlans,
    nights: "Geen service ’s nachts en in het weekend.",
    /** {plan} becomes the name of the plan. */
    planFold: "Wat {plan} omvat",
    unusedHours: "Ongebruikte uren",
    fold: "Uren, meerwerk en updates zonder contract",
    details: [
      `${officeHours} De tijden in beide contracten zijn antwoord- en starttijden, geen hersteltijden.`,
      "Wijzigingen buiten de afgesproken omvang of de inbegrepen uren spreken we eerst schriftelijk af. U ontvangt een urenoverzicht.",
      "Hosting, domein en eventuele kosten voor het CMS betaalt u rechtstreeks aan de aanbieder.",
      "Voor een gesubsidieerd project kan Care doorlopen tot het einde van het project, maximaal 36 maanden. Ga na of uw subsidieverstrekker vooruitbetaling accepteert.",
      "Zonder contract kan uw IT-afdeling de updates installeren met onze instructies. Of u bestelt ze per keer, tegen het uurtarief.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Meerwerk",
    price: prices.hourly,
    unit: "per uur",
  },

  technicalReview: {
    id: "technical-review",
    title: "Technische beoordeling",
    price: prices.review,
    text: "We beoordelen de snelheid, het gebruiksgemak, de toegankelijkheid en de techniek van uw website. U houdt er een schriftelijke, geordende lijst met wijzigingen aan over.",
    limits: ["Wordt verrekend als u binnen 90 dagen een project bestelt.", "Vervangt geen onafhankelijke audit."],
    action: { label: "Beoordeling aanvragen", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Overige vragen", items: questions },

  closing: {
    title: "Welke datum staat er in uw werkplan?",
    action: links.contact,
    secondary: links.procurement,
  },
};
