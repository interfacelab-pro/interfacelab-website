import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Website für Forschungsprojekte: Preise ab 4.500\u00a0€",
  description: "Projektwebsite ab 4.500\u00a0€, Institutswebsite ab 7.500\u00a0€, Plattform ab 12.000\u00a0€, alles netto. Was enthalten ist, was extra kostet, wann Sie zahlen.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Sprachen", project: "Eine", institute: "Mehr als eine", platform: "Mehr als eine" },
  { label: "Erscheinungsbild", project: "Mit Ihrem Logo", institute: "Logo und Gestaltungsrichtlinien", platform: "Erweiterte Richtlinien und Vorlagen" },
  { label: "Suchmaschinen", project: "Grundlagen", institute: "Erweitert", platform: "Erweitert" },
  { label: "Login, Datenbank oder andere Systeme", project: "Nicht enthalten", institute: "Nicht enthalten", platform: "Nach Vereinbarung" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "Was kostet eine Projektwebsite?",
    answer: [
      { type: "p", text: `Eine Projektwebsite von Interface Lab kostet ab ${prices.project} netto. Das schriftliche Angebot legt den Preis für den vereinbarten Leistungsumfang fest. Für spätere Änderungen nennen wir Ihnen den Preis, bevor wir damit beginnen.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Warum keine Website für 700\u00a0€?",
    answer: [
      { type: "p", text: "Wenn eine fertige Vorlage zu Ihren Inhalten passt, nehmen Sie sie. Ein niedriger Preis bedeutet meist ein fertiges Layout, das Sie selbst füllen." },
      { type: "p", text: "Unser Preis umfasst eine Gestaltung für Ihr Projekt, eine Prüfung der Barrierefreiheit von Hand mit Bericht, eine Schulung für Ihre Redaktion und eine schriftliche Übergabe. Prüfen Sie, ob das günstigere Angebot diese vier Punkte nennt." },
    ],
  },
  {
    id: "university-system",
    question: "Warum nicht das System unserer Universität?",
    answer: [
      { type: "p", text: "Nutzen Sie es, wenn es Ihren Bedarf deckt. Es kostet weniger, und Ihre IT-Abteilung betreut es." },
      { type: "p", text: "Eine eigene Website ist sinnvoll, wenn mehrere Partner eine neutrale Adresse brauchen, wenn dem System eine nötige Funktion fehlt oder wenn die Website länger bestehen soll, als ein einzelner Partner beteiligt ist. Manche Universitäten erlauben externe Websites nur als Ausnahme. Fragen Sie deshalb zuerst nach." },
    ],
  },
  {
    id: "yearly-cost",
    question: "Was kostet die Website pro Jahr?",
    answer: [
      { type: "p", text: "Hosting, Domain, Redaktionssystem und Wartung. Ein Beispiel für eine Projekt- oder Institutswebsite mit Sanity:" },
      {
        type: "table",
        caption: "Laufende Kosten pro Jahr, netto, nach Anbieterpreisen vom Dezember 2026",
        head: ["Posten", "Pro Jahr"],
        rows: [
          ["Standardhosting in Deutschland und eine Domain", "etwa 105\u00a0€"],
          ["Redaktionssystem: Sanity, kostenloser Tarif", "0\u00a0$"],
          ["Redaktionssystem: Sanity, bezahlter Tarif, vier Personen", "720\u00a0$"],
          ["Wartung, Care", prices.careYear],
          ["Wartung, Care Plus", `ab ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "Im kostenlosen Tarif von Sanity haben alle, die Inhalte pflegen, Administrationsrechte. Für größere Teams empfehlen wir deshalb den bezahlten Tarif. Andere Systeme und Hoster haben andere Preise. Das Angebot nennt die Kosten für Ihre Website." },
      { type: "p", text: ["Unser Leitfaden rechnet drei Jahre durch: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Gestaltung und Entwicklung von Websites für Forschungsprojekte und Institute",
  title: "Angebote und Preise",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Projektwebsite",
        price: prices.project,
        text: "Für ein gefördertes Projekt mit Meldungen, Veranstaltungen und Ergebnissen.",
        limit: "Eine Sprache. Ihr vorhandenes Logo.",
        action: { label: "Projektwebsite anfragen", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Institutswebsite",
        price: prices.institute,
        text: "Für Institute, Programme oder Stiftungen, die ein Erscheinungsbild und weitere Sprachen brauchen.",
        limit: "Logo und Gestaltungsrichtlinien enthalten.",
        action: { label: "Institutswebsite anfragen", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Plattform",
        price: prices.platform,
        text: "Für Websites, auf denen man sich anmeldet, Daten durchsucht oder etwas einreicht.",
        limit: "Angebot nach einem Gespräch über den Umfang.",
        action: { label: "Plattform anfragen", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "In jedem Angebot",
    items: [
      "Gestaltung für Smartphone und Desktop",
      "Ein Redaktionssystem, eingerichtet für Ihr Team",
      "Texte, Übersetzung und Korrektorat",
      "Umzug der Inhalte Ihrer alten Website",
      "Umsetzung nach WCAG 2.2 AA",
      "Unsere eigene Prüfung der Barrierefreiheit, mit Bericht",
      "Barrierefreie Aufbereitung Ihrer vorhandenen PDFs",
      "Ein Kontaktformular mit Versand an Ihr Postfach",
      "Standardmäßig kein Tracking",
      "Eine feste Ansprechperson",
      "Schulung, Code, Zugänge und schriftliche Anleitung",
      "Kostenlose Beseitigung von Mängeln, mindestens 30 Tage lang",
    ],
    note: "Mit KI arbeiten wir schneller. Unser Team steuert sie und prüft jeden Text, und Sie geben ihn frei. Das Angebot nennt die Sprachen, die Zahl der Seiten, die wir schreiben und übertragen, und die Zahl der PDFs, die wir bearbeiten.",
  },

  exclusions: {
    id: "exclusions",
    title: "Nicht enthalten",
    items: [
      "Fotos, Videos, kostenpflichtige Bilder und Schriften",
      "Deutsche Gebärdensprache und Leichte Sprache",
      "Gebühren für Hosting, Domain und Lizenzen",
      "Rechtstexte und Rechtsberatung",
      "Apps für Android und iOS",
    ],
    note: "Brauchen Sie etwas davon? Wir bieten es gesondert an oder sagen Ihnen, welche Fachleute Sie fragen können.",
  },

  compare: {
    id: "compare",
    title: "Die Unterschiede",
    caption: "Unterschiede zwischen Projektwebsite, Institutswebsite und Plattform",
    feature: "Merkmal",
    columns: {
      project: { name: "Projektwebsite", price: `ab ${prices.project}` },
      institute: { name: "Institutswebsite", price: `ab ${prices.institute}` },
      platform: { name: "Plattform", price: `ab ${prices.platform}` },
    },
    rows: compareRows,
    note: "Das Angebot nennt die Zahl der Seitentypen und Sprachen.",
  },

  payment: {
    id: "payment",
    title: "Wann Sie zahlen",
    plans: [
      {
        title: "Öffentliche Einrichtungen und geförderte Projekte",
        steps: [
          { share: "40\u00a0%", when: "Entwurf abgenommen" },
          { share: "40\u00a0%", when: "Umsetzung abgenommen" },
          { share: "20\u00a0%", when: "Nach dem Start" },
        ],
      },
      {
        title: "Private Organisationen",
        steps: [
          { share: "30\u00a0%", when: "Bei Auftragserteilung" },
          { share: "40\u00a0%", when: "Entwurf freigegeben" },
          { share: "30\u00a0%", when: "Zum Start" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Zahlung, Mängel und Kündigung", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Wartung nach Wunsch",
    /** Name in the structured data. */
    name: "Wartung",
    plans: maintenancePlans,
    nights: "Kein Service nachts und am Wochenende.",
    /** {plan} becomes the name of the plan. */
    planFold: "Was {plan} enthält",
    unusedHours: "Nicht genutzte Stunden",
    fold: "Zeiten, Zusatzarbeit, Wartung ohne Paket",
    details: [
      `${officeHours} Die Zeiten in beiden Paketen gelten für unsere Antwort und den Arbeitsbeginn, nicht für die Behebung des Problems.`,
      "Änderungen, die über den vereinbarten Umfang oder die enthaltenen Stunden hinausgehen, vereinbaren wir vorher schriftlich. Sie erhalten einen Stundennachweis.",
      "Hosting, Domain und Gebühren für ein Redaktionssystem zahlen Sie direkt an den Anbieter.",
      "Bei einem geförderten Projekt kann Care bis zum Projektende laufen, höchstens 36 Monate. Klären Sie, ob Ihr Fördermittelgeber eine Zahlung im Voraus akzeptiert.",
      "Ohne Paket kann Ihre IT-Abteilung die Updates mit unserer Anleitung installieren. Oder Sie beauftragen sie einzeln, zum Stundensatz.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Zusatzarbeit",
    price: prices.hourly,
    unit: "pro Stunde",
  },

  technicalReview: {
    id: "technical-review",
    title: "Technische Prüfung",
    price: prices.review,
    text: "Wir prüfen Ladezeit, Bedienbarkeit, Barrierefreiheit und Technik Ihrer Website. Sie behalten eine schriftliche, geordnete Liste von Änderungen.",
    limits: ["Der Preis wird angerechnet, wenn Sie innerhalb von 90 Tagen ein Projekt beauftragen.", "Unsere Prüfung ersetzt keine unabhängige."],
    action: { label: "Prüfung anfragen", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Weitere Fragen", items: questions },

  closing: {
    title: "Welches Datum steht in Ihrem Arbeitsplan?",
    action: links.contact,
    secondary: links.procurement,
  },
};
