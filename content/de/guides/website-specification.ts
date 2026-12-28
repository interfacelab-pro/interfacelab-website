import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Leistungsbeschreibung für eine Forschungswebsite",
    description: "Zehn Punkte für die Leistungsbeschreibung einer Forschungswebsite, mit Beispielsätzen, die Sie übernehmen und anpassen können.",
    path: "/guides/website-specification",
  },
  title: "Was gehört in die Leistungsbeschreibung einer Forschungswebsite?",
  shortAnswer: "Für eine kleine Website genügen zwei bis vier Seiten. Nennen Sie den Zweck, die Seitentypen, die festen Anforderungen und was Sie prüfen, bevor Sie zahlen. Die technische Lösung überlassen Sie dem Dienstleister, sofern Ihre IT-Abteilung keine vorgibt.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Warum auch für eine kleine Website?",
      body: [
        { type: "p", text: "Ohne Leistungsbeschreibung bieten drei Dienstleister drei verschiedene Websites an. Sie können die Preise nicht vergleichen, und die Beschaffungsstelle gibt den Vorgang vielleicht zurück." },
        { type: "p", text: "Öffentliche Einrichtungen nennen dieses Dokument Leistungsbeschreibung. Die Sätze in Anführungszeichen sind Beispiele. Übernehmen Sie sie und ändern Sie, was nicht passt." },
      ],
    },
    {
      id: "purpose",
      title: "1. Zweck und Zielgruppen",
      body: [
        { type: "p", text: "Beschreiben Sie das Projekt in zwei Sätzen und nennen Sie dann die Zielgruppen, die wichtigste zuerst. „Alle, die sich für unsere Forschung interessieren“ hilft bei der Gestaltung nicht." },
        { type: "note", text: "„Die Website informiert Krankenhäuser über die Studie und gibt den Partnern einen Ort, an dem sie Ergebnisse veröffentlichen. Hauptzielgruppe ist das klinische Personal. Presse und Fördermittelgeber folgen an zweiter Stelle.“" },
      ],
    },
    {
      id: "content",
      title: "2. Seitentypen und Inhalte",
      body: [
        { type: "p", text: "Listen Sie Seitentypen auf, zum Beispiel Startseite, Meldung, Veranstaltung, Person, Publikation und einfache Textseite. Ergänzen Sie, wie viele Einträge Sie im ersten Jahr erwarten, wer Texte und Bilder liefert und in welchen Sprachen." },
        { type: "note", text: "„Die Website ist auf Englisch und Deutsch. Der Auftraggeber liefert alle Texte in beiden Sprachen. Der Auftragnehmer pflegt die ersten 20 Seiten ein.“" },
      ],
    },
    {
      id: "editing",
      title: "3. Redaktion",
      body: [
        { type: "p", text: "Geben Sie an, wie viele Personen Inhalte pflegen, wie oft, und was sie ändern können müssen. Wenn Ihre IT-Abteilung nur ein bestimmtes System unterstützt, nennen Sie es hier. Diese Anforderung kann viele Dienstleister ausschließen. Prüfen Sie deshalb, ob es wirklich eine Vorgabe ist." },
      ],
    },
    {
      id: "data",
      title: "4. Hosting und personenbezogene Daten",
      body: [
        { type: "p", text: "Sprechen Sie mit Ihren Datenschutzbeauftragten, bevor Sie diesen Teil schreiben. Fragen Sie, wo Daten gespeichert werden dürfen und welche externen Dienste erlaubt sind." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "„Die Website wird in der EU gehostet. Sie lädt keine Schriften, Skripte, Karten oder Videos von Dritten, bevor die Besuchenden zustimmen. Das Angebot nennt jeden Anbieter, der personenbezogene Daten verarbeitet, mit Standort.“" },
      ],
    },
    {
      id: "accessibility",
      title: "5. Barrierefreiheit",
      body: [
        { type: "p", text: "Nennen Sie einen Standard, eine Stufe und eine Prüfung. Den Satz „Die Website muss barrierefrei sein“ kann niemand überprüfen." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Geben Sie auch an, wer prüft. Eine Prüfung durch den Dienstleister und eine Prüfung durch Dritte unterscheiden sich im Preis und in der Aussagekraft. Mehr dazu: ", { label: "Welche Regeln zur Barrierefreiheit für eine Forschungswebsite gelten", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "„Die Website erfüllt die Anforderungen an Webseiten der EN 301 549 v3.2.1 und die WCAG 2.2, Stufe AA. Der Auftragnehmer prüft mit Tastatur, Screenreader und einem automatischen Werkzeug und liefert einen datierten Bericht mit offenen Punkten.“" },
      ],
    },
    {
      id: "funder",
      title: "6. Vorgaben des Fördermittelgebers",
      body: [
        { type: "p", text: "Übernehmen Sie den genauen Wortlaut und die Logo-Regeln aus Ihrem Zuwendungsbescheid oder Ihrer Finanzhilfevereinbarung. Partner haben oft eine ältere Fassung im Kopf." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Termine",
      body: [
        { type: "p", text: "Nennen Sie das Datum, an dem die Website online sein muss, und den Grund. Rechnen Sie dann rückwärts. Nehmen Sie auch Ihre eigenen Freigaben in den Plan auf, denn sie können länger dauern als der Entwurf." },
        { type: "note", text: "„Die Website muss am 30. Juni online sein, weil ein Bericht an den Fördermittelgeber fällig ist. Der Auftraggeber kommentiert Entwürfe innerhalb von zehn Arbeitstagen.“" },
      ],
    },
    {
      id: "acceptance",
      title: "8. Abnahme und Zahlung",
      body: [
        { type: "p", text: "Schreiben Sie auf, was Sie vor der Abnahme prüfen. Das bewahrt beide Seiten am Ende vor einem Streit über Geschmacksfragen. Zum Beispiel:" },
        {
          type: "list",
          items: [
            "Alle vereinbarten Seitentypen funktionieren auf Smartphone und Desktop.",
            "Zwei Personen aus Ihrer Redaktion haben ohne Hilfe eine Seite veröffentlicht.",
            "Der Bericht zur Barrierefreiheit liegt vor, und seine offenen Punkte sind abgestimmt.",
            "Vor der Einwilligung sendet die Website keine Anfrage an Dritte.",
          ],
        },
        { type: "p", text: "Knüpfen Sie jede Zahlung an eine Teilleistung, die Sie abgenommen haben." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Wer betreibt die Website nach dem Projekt?",
      body: [
        { type: "p", text: "Entscheiden Sie das jetzt und halten Sie es fest. Geben Sie an, wie lange die Website online bleiben muss und wer verantwortlich ist, wenn es das Projektteam nicht mehr gibt. Verlangen Sie für Hosting und Wartung einen eigenen Jahrespreis." },
        { type: "note", text: "„Die Website bleibt nach Projektende fünf Jahre online. Das Angebot nennt die Kosten pro Jahr für Hosting, Updates und Sicherungen.“" },
      ],
    },
    {
      id: "handover",
      title: "10. Rechte und Übergabe",
      body: [
        { type: "p", text: "Listen Sie auf, was Sie erhalten möchten: Quellcode, Design-Dateien, Zugang zu allen Konten und eine schriftliche Anleitung. Lassen Sie Domain und Hosting vom ersten Tag an auf Ihre Einrichtung laufen." },
        { type: "note", text: "„Mit der letzten Zahlung erhält der Auftraggeber die ausschließlichen, zeitlich und räumlich unbeschränkten Nutzungsrechte an Code und Gestaltung, die für diesen Auftrag entstanden sind. Ein anderer Dienstleister muss die Arbeit mit den gelieferten Unterlagen fortführen können.“" },
      ],
    },
    {
      id: "compare",
      title: "Wie vergleichen wir die Angebote?",
      body: [
        { type: "p", text: ["Legen Sie die Kriterien fest, bevor die Angebote eintreffen. Zwei veröffentlichte Ausschreibungen zeigen, wie andere Projekte vorgehen. Das ", { label: "ZOE Institut (PDF, auf Englisch)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " gewichtete den Preis mit 40\u00a0%, Erfahrung und technischen Hintergrund mit 30\u00a0% und mit je 10\u00a0% die Erfahrung mit öffentlichen oder EU-Projekten, die Sprache und eine inklusive, barrierefreie Gestaltung. ", { label: "OPERAS (PDF, auf Englisch)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " vergab 30 Punkte für den Preis und je 14 für Barrierefreiheit, Gestaltung und Umsetzungsplan."] },
        { type: "p", text: ["Bei einem kleinen Auftrag kann eine Tabelle mit Preis, fehlenden Posten und offenen Fragen genügen. Ihre Beschaffungsstelle weiß, welche Form sie braucht. Zum Budget selbst siehe: ", { label: "Was die Website eines Forschungsprojekts kostet", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institut: Auftragsbekanntmachung, 2025 (PDF, auf Englisch)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: Aufforderung zur Angebotsabgabe, Juni 2026 (PDF, auf Englisch)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Unsere Antworten auf diese Punkte",
    text: "Hosting, personenbezogene Daten, Barrierefreiheit und Übergabe bei Interface Lab, auf einer Seite.",
    link: { label: "Für Beschaffung und Datenschutz", href: "/procurement" },
  },
};
