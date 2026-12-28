import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Websites für Forschungsprojekte | Interface Lab",
  description: `Websites für Forschungsprojekte und Institute, ab ${prices.project} netto. Antworten zu Hosting, Datenschutz und Barrierefreiheit auf einer Seite.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Websites für öffentlich geförderte Forschung",
    lead: "Interface Lab gestaltet und baut Websites für Projekte und Institute und beantwortet, was Beschaffung und Datenschutz fragen werden.",
    price: `Ab ${prices.project} netto`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Sechs Dokumente von Interface Lab: Angebot, AV-Vertrag, Umsetzung, Wochenbericht, Bericht zur Barrierefreiheit und Anleitung.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "Ihr Starttermin steht. Drei Stellen können ihn noch kippen.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Jedes Blatt ist eine Seite dieser Website. Das längste, in Blau, beantwortet die Fragen Ihrer drei Stellen.",
    items: [
      {
        office: "Beschaffung",
        question: "Bei wem kaufen wir?",
        href: "/procurement#supplier",
        answer: "Bei einem estnischen Unternehmen, zum schriftlich vereinbarten Festpreis.",
      },
      {
        office: "Datenschutz",
        question: "Wohin gehen die Daten?",
        href: "/procurement#data-protection",
        answer: "Zum Hoster und zum Redaktionssystem, die wir mit Ihnen auswählen. Das Angebot nennt den Ort. Für die KI-Unterstützung gehen Texte an Anthropic, ein US-Unternehmen.",
      },
      {
        office: "Barrierefreiheit",
        question: "Wer prüft sie?",
        href: "/procurement#accessibility",
        answer: "Wir, von Hand und mit einem Werkzeug. Sie bekommen den Bericht.",
      },
    ],
    close: { label: "Zur Seite für die Beschaffung", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Drei Angebote, drei Einstiegspreise",
    items: [
      { name: "Projektwebsite", price: prices.project, text: "Eine Website, die Ihr Team selbst pflegt.", href: "/pricing#project-site" },
      { name: "Institutswebsite", price: prices.institute, text: "Dazu ein Erscheinungsbild und weitere Sprachen.", href: "/pricing#institute-site" },
      { name: "Plattform", price: prices.platform, text: "Dazu ein Login oder eine Datenbank.", href: "/pricing#platform" },
    ],
    note: "Alle Preise sind netto. Eine App für Android und iOS bieten wir auf Wunsch gesondert an.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Fünf Schritte, und was Sie beitragen",
    steps: [
      { title: "Gespräch", fromYou: "Starttermin, und wer freigibt", text: "30 Minuten, kostenlos." },
      { title: "Angebot", fromYou: "Eine Person, die entscheidet", text: "Festpreis, Leistungsumfang und Abnahmekriterien, schriftlich." },
      { title: "Entwurf", fromYou: "Eine gesammelte Rückmeldung", text: "jeder Seitentyp, für Smartphone und Desktop. Bitte sammeln Sie vorher die Kommentare aller Partner." },
      { title: "Umsetzung", fromYou: "Texte oder Stichpunkte, dazu Bilder", text: "auf einer nicht öffentlichen Vorschauseite, mit einem kurzen Bericht pro Woche." },
      { title: "Start", fromYou: "Eine letzte Prüfung", text: "Sie prüfen die Website anhand der vereinbarten Kriterien und nehmen sie ab. Wir übergeben Code, Zugänge und Anleitung." },
    ],
    fold: "Was wir in jedem Schritt tun",
    note: "Jedes Angebot enthält einen Zeitplan. Er hängt von Ihren Inhalten und Ihren Freigaben ab.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Vier Dokumente, die Ihnen bleiben",
    /** `id` names the picture. The title is printed in it too, in English: public/documents/. */
    documents: [
      { id: "offer", title: "Angebot", text: "Vor dem Auftrag: Festpreis und Leistungsumfang" },
      { id: "weekly-report", title: "Wochenbericht", text: "Jede Woche: was erledigt ist, was als Nächstes kommt" },
      { id: "accessibility-report", title: "Bericht zur Barrierefreiheit", text: "Zum Start, mit den offenen Punkten" },
      { id: "instructions", title: "Anleitung", text: "Zum Start, für den Betrieb ohne uns" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "Nach der letzten Zahlung haben Sie die ausschließlichen Nutzungsrechte am Code. Hosting und Domain laufen auf Ihren Namen.",
    link: { label: "Was, wenn es Interface Lab nicht mehr gibt?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "Wann muss die Website online sein?",
    action: buttons.contact,
  },
};
