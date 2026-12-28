import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Projektwebsite in Horizont Europa (Horizon Europe): Regeln",
    description: "Was die Finanzhilfevereinbarung für die Website verlangt: EU-Emblem, Finanzierungserklärung, Haftungsausschluss. Und was vor Projektende zu klären ist.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "Was braucht eine Projektwebsite für Horizont Europa?",
  shortAnswer: "Das EU-Emblem mit der Finanzierungserklärung und den Haftungsausschluss aus Artikel 17.3 Ihrer Finanzhilfevereinbarung. Es gibt keine allgemeine Regel, nach der jedes Projekt eine eigene Website braucht. Ihr Arbeitsplan kann aber eine zusagen. Dann ist sie verbindlich.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Ist eine Projektwebsite Pflicht?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Öffnen Sie Anhang 1 Ihrer Finanzhilfevereinbarung und suchen Sie nach „website“. Ist sie dort als zu erbringende Leistung (Deliverable) aufgeführt, gelten für Sie das Datum und der Inhalt, die dort stehen." },
      ],
    },
    {
      id: "must-show",
      title: "Was muss die Website zeigen?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Regeln zur Sichtbarkeit auf der Website",
          head: ["Element", "Regel"],
          rows: [
            ["EU-Emblem", "Mindestens so auffällig wie die anderen Logos. Nicht verändern und nicht mit einem anderen Logo verbinden."],
            ["Größe", "Mindestens 1\u00a0cm hoch, laut den Leitlinien zum Emblem"],
            ["Finanzierungserklärung", "Neben dem Emblem, vollständig ausgeschrieben"],
            ["Haftungsausschluss", "Der Text aus Artikel 17.3, mit dem Namen Ihrer Bewilligungsbehörde"],
            ["Andere EU-Logos", "Nur das Emblem darf auf die Unterstützung der EU hinweisen. Einige Programme und gemeinsame Unternehmen verlangen zusätzlich ihr eigenes Logo."],
          ],
        },
        { type: "p", text: "Wir empfehlen den Footer jeder Seite, denn viele Besuchende sehen die Startseite nie. Bei Verstößen gegen diese Regeln kann die Finanzhilfe gekürzt werden." },
      ],
    },
    {
      id: "content",
      title: "Was gehört auf die Website?",
      body: [
        { type: "p", text: "Die Finanzhilfevereinbarung verlangt Informationen, die verschiedene Zielgruppen erreichen, auch die Öffentlichkeit. Eine Liste von Seiten enthält sie nicht. Für eine kleine Website würden wir Folgendes einplanen:" },
        {
          type: "list",
          items: [
            "Das Ziel des Projekts, verständlich, in drei Sätzen",
            "Partner, mit Links",
            "Ergebnisse und Publikationen, verlinkt mit dem Repositorium",
            "Meldungen und Veranstaltungen",
            "Eine Ansprechperson, die antwortet",
            "Nummer der Finanzhilfevereinbarung, Emblem, Finanzierungserklärung und Haftungsausschluss",
            "Impressum, Datenschutzerklärung und, wo das Gesetz es verlangt, eine Erklärung zur Barrierefreiheit",
          ],
        },
        { type: "p", text: "Für die Veröffentlichung von Ergebnissen gibt es eine eigene Regel: Informieren Sie die anderen Partner mindestens 15 Tage vorher, sofern Ihr Konsortium nichts anderes vereinbart hat." },
        { type: "p", text: ["Welche Anforderungen an die Barrierefreiheit gelten, hängt davon ab, wer die Website betreibt. Siehe: ", { label: "Welche Regeln gelten", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "Wie lange muss sie online bleiben?",
      body: [
        { type: "p", text: "Der Leitfaden der EU zur Finanzhilfevereinbarung nennt keine allgemeine Zahl von Jahren. Darin steht, dass der Betrieb der Projektwebsite nach dem Projekt weitergehen kann, wenn dies verlangt ist. Prüfen Sie Anhang 1 und Ihre Aufforderung zur Einreichung von Vorschlägen (Call)." },
        { type: "p", text: "Klären Sie drei Dinge, solange noch Budget da ist: wer die Domain bezahlt, wer Updates installiert und wer die Website abschalten darf. Eine einfache Website lässt sich in statische Seiten umwandeln, die wenig Pflege brauchen." },
      ],
    },
    {
      id: "cost",
      title: "Lässt sie sich aus der Finanzhilfe bezahlen?",
      body: [
        { type: "p", text: "Kommunikation ist Teil des Projekts. Die Kosten dafür können daher unter den üblichen Bedingungen förderfähig sein. Die Website gilt als eingekaufte Leistung oder als Unterauftrag, je nachdem, wie Anhang 1 sie beschreibt. Fragen Sie Ihr Projektbüro, bevor Sie beauftragen." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Zu den Beträgen siehe: ", { label: "Was die Website eines Forschungsprojekts kostet", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Muster-Finanzhilfevereinbarung für Horizont Europa v1.2, Juni 2026, Artikel 17 und Anhang 5 (auf Englisch)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Europäische Kommission: Verwendung des EU-Emblems, Leitlinien für Empfänger von EU-Mitteln (PDF, auf Englisch)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Europäische Kommission: Kommunikation und Sichtbarkeit der EU (auf Englisch)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Europäische Exekutivagentur für die Forschung (REA): Hinweis auf die EU-Förderung (auf Englisch)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Eine Website für Ihr Projekt",
    text: "Feste Einstiegspreise, Übergabe inklusive.",
    link: { label: "Angebote und Preise", href: "/pricing" },
  },
};
