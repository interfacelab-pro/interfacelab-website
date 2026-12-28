import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Barrierefreie Website in der Forschung: Was gilt?",
    description: "So finden Sie heraus, ob das Gesetz für Ihr Projekt oder Institut gilt, welche WCAG-Version heute zählt und was öffentliche Stellen veröffentlichen müssen.",
    path: "/guides/website-accessibility-rules",
  },
  title: "Welche Regeln zur Barrierefreiheit gelten für eine Forschungswebsite?",
  shortAnswer: "Es kommt darauf an, wer die Website betreibt. Öffentliche Stellen müssen ihre Website barrierefrei machen. Maßgebliche Norm ist die EN 301 549, die heute WCAG 2.1 AA verwendet. In Deutschland kommen durch Bundes- oder Landesrecht Pflichten hinzu, etwa eine Erklärung zur Barrierefreiheit. Bei privaten Organisationen kann Barrierefreiheit trotzdem eine Bedingung der Förderung sein.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "Gilt das Gesetz für unser Institut?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "Fragen Sie in einem Konsortium, welcher Partner die Website betreibt. Für die Website einer staatlichen Universität gilt etwas anderes als für die eines privaten Vereins, auch wenn beide dasselbe Projekt zeigen." },
        {
          type: "table",
          caption: "Erste Orientierung. Ihre Rechtsabteilung muss sie bestätigen.",
          head: ["Betreiber der Website", "Wahrscheinliche Einordnung"],
          rows: [
            ["Staatliche Universität, Landes- oder Bundesinstitut", "Regeln für öffentliche Stellen gelten"],
            ["Privatrechtliches Institut, überwiegend staatlich finanziert", "Kann erfasst sein: Finanzierung und Kontrolle prüfen"],
            ["Private Stiftung oder privater Verein", "Oft nicht erfasst: Bedingungen der Förderung prüfen"],
            ["Unabhängige Ausgründung aus der Forschung", "Meist außerhalb der Regeln für öffentliche Stellen"],
          ],
        },
        { type: "p", text: "In Deutschland gilt für Stellen des Bundes das Bundesrecht und für Stellen der Länder das Recht ihres Landes. Jedes der 16 Länder hat eigene Regeln. Übernehmen Sie deshalb keinen Text eines anderen Instituts, ohne ihn zu prüfen." },
      ],
    },
    {
      id: "version",
      title: "Welche WCAG-Version ist vorgeschrieben?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Für eine neue Website empfehlen wir, schon jetzt nach WCAG 2.2 AA zu bauen. Damit kommen einige Kriterien hinzu, zum Beispiel zur Größe von Klickflächen und zu wiederholten Eingaben in Formularen. Nennen Sie im Vertrag auch die Version der EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "Was müssen wir veröffentlichen?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "Das Landesrecht kann in beiden Punkten abweichen. Videos in Gebärdensprache und Texte in Leichter Sprache kommen von spezialisierten Anbietern. Holen Sie deshalb früh Angebote ein." },
        { type: "h3", text: "Was in einer Erklärung zur Barrierefreiheit stehen sollte" },
        {
          type: "list",
          items: [
            "Für welche Website sie gilt und welcher Standard verwendet wurde",
            "Wie weit die Website den Standard erfüllt und welche Teile nicht",
            "Warum diese Teile nicht barrierefrei sind und wo es eine Alternative gibt",
            "Wann und von wem die Website geprüft wurde",
            "Wie man eine Barriere meldet und wo man sich beschweren kann, wenn die Antwort nicht weiterhilft",
          ],
        },
        { type: "p", text: "Der Dienstleister kann die Prüfergebnisse liefern. Die Erklärung selbst ist Ihre Sache, denn Ihre Einrichtung ist dafür verantwortlich." },
      ],
    },
    {
      id: "order",
      title: "Was fragen wir den Dienstleister?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "Das ist auch günstiger. Eine Farbe mit zu wenig Kontrast ist im Entwurf in einer Minute geändert. Nach dem Start kann dieselbe Korrektur jede Seite und die Drucksachen betreffen." },
        {
          type: "list",
          ordered: true,
          items: [
            "Nach welchem Standard, welcher Version und welcher Stufe bauen Sie?",
            "Was prüfen Sie von Hand und was mit einem Werkzeug?",
            "Was wird der Bericht enthalten?",
            "Wer behebt Mängel, und auf wessen Kosten?",
          ],
        },
        { type: "p", text: "Automatische Werkzeuge finden nur einen Teil der Probleme. Ein Werkzeug kann melden, dass ein Bild keinen Alternativtext hat. Es kann nicht melden, dass der Text falsch ist. Ein Mensch muss die Website mit Tastatur und Screenreader bedienen." },
      ],
    },
    {
      id: "daily-work",
      title: "Wie bleibt die Website barrierefrei?",
      body: [
        { type: "p", text: "Jeder neue Inhalt kann eine Barriere schaffen. Diese Gewohnheiten verhindern viele davon:" },
        {
          type: "list",
          items: [
            "Schreiben Sie Alternativtexte für Bilder, die Informationen vermitteln, vor allem für Diagramme.",
            "Gliedern Sie mit Überschriften, in der richtigen Reihenfolge.",
            "Schreiben Sie Linktexte, die für sich allein verständlich sind. „Jahresbericht 2026“ ist besser als „hier“.",
            "Versehen Sie Videos mit Untertiteln.",
            "Veröffentlichen Sie Ergebnisse zuerst als Webseite. Eine PDF-Datei muss eigens barrierefrei gemacht werden.",
          ],
        },
        { type: "p", text: "Schulen Sie alle, die Inhalte pflegen, und wiederholen Sie die Schulung, wenn Personen wechseln." },
      ],
    },
    {
      id: "eaa",
      title: "Spielt der European Accessibility Act eine Rolle?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Eine Website, die nur über Forschung informiert, ist ein anderer Fall als ein Onlineshop. Wenn Sie auf Ihrer Website Tickets, Bücher oder Kurse an Privatpersonen verkaufen, fragen Sie Ihre Rechtsabteilung auch nach diesem Gesetz." },
      ],
    },
    {
      id: "checklist",
      title: "Checkliste",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Benennen Sie die Organisation, die die Website betreibt.",
            "Fragen Sie Ihre Rechtsabteilung schriftlich, ob diese Organisation erfasst ist und von welchem Gesetz.",
            "Nehmen Sie den Standard, seine Version und die Prüfungen in Ihre Leistungsbeschreibung auf.",
            "Planen Sie Geld für Gebärdensprache und Leichte Sprache ein, wenn Sie beides brauchen.",
            "Legen Sie fest, wer die Erklärung aktualisiert.",
          ],
        },
        { type: "p", text: [{ label: "Was in die Leistungsbeschreibung einer Forschungswebsite gehört", href: "/guides/website-specification" }] },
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
    title: "Wie wir Barrierefreiheit umsetzen",
    text: "Standard, Prüfungen, Bericht und Grenzen, geschrieben für die Stelle, die bei Ihnen dafür zuständig ist.",
    link: { label: "Unsere Antworten zur Barrierefreiheit", href: "/procurement#accessibility" },
  },
};
