import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "Was kostet eine Website für ein Forschungsprojekt?",
    description: "Veröffentlichte Budgets von 700\u00a0€ bis 54.621\u00a0€, was den Preis bestimmt, eine Rechnung über drei Jahre und Kosten, die oft vergessen werden.",
    path: "/guides/research-project-website-cost",
  },
  title: "Was kostet die Website eines Forschungsprojekts?",
  shortAnswer: `Veröffentlichte Beträge reichen von 700\u00a0€ für eine fertige Website bis zu mehr als 50.000\u00a0€ für eine Website mit Datenbank. Projektwebsites von Interface Lab kosten ab ${prices.project} netto. Planen Sie auch Geld für die Jahre nach dem Start ein: Hosting und unser kleineres Wartungspaket kosten zusammen etwa 1.300\u00a0€ pro Jahr.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "Was zahlen andere?",
      body: [
        { type: "p", text: "Nur wenige Agenturen veröffentlichen Preise. Im Dezember 2026 haben wir die Websites von elf Dienstleistern gelesen, die in Europa für Forschung und öffentliche Auftraggeber arbeiten. Nur einer nannte auf der gelesenen Seite Zahlen. Ausschreibungen sind eine bessere Quelle, denn öffentliche Auftraggeber geben oft ein Budget an." },
        {
          type: "table",
          caption: "Veröffentlichte Preise und Budgets, 2025 und 2026",
          head: ["Was angeboten oder gekauft wurde", "Betrag"],
          rows: [
            ["Fertige Projektwebsite eines spezialisierten Anbieters", "700\u00a0€ oder 1.500\u00a0€, dazu 15\u00a0€ pro Monat"],
            ["Unsere Projektwebsite", `ab ${prices.project} netto`],
            ["Neugestaltung und Ausbau von drei Drupal-Plattformen, OPERAS, Brüssel, 2026", "etwa 45.000\u00a0€ netto"],
            ["Ausbau einer WordPress-Projektwebsite mit Datenbank, ZOE Institut, Köln, 2025", "54.621,85\u00a0€ netto"],
          ],
        },
        { type: "p", text: "Hinter diesen Beträgen stehen sehr unterschiedliche Leistungen. Sie zeigen also eine Spanne und keinen Durchschnitt. Kleine Direktaufträge werden selten veröffentlicht. Wir haben kaum öffentliche Angaben dazu gefunden." },
      ],
    },
    {
      id: "drivers",
      title: "Was treibt den Preis nach oben?",
      body: [
        { type: "p", text: "Die Zahl der Seiten ist weniger wichtig, als die meisten erwarten. Zwanzig Publikationsseiten mit demselben Layout sind schnell gebaut. Vier Seiten mit vier Layouts sind es nicht." },
        {
          type: "list",
          items: [
            "Seitentypen: Jedes neue Layout wird entworfen, gebaut und geprüft.",
            "Sprachen: Jede bringt Arbeit im Redaktionssystem, in den Menüs und bei den Prüfungen. Fragen Sie, ob die Übersetzung enthalten ist.",
            "Erscheinungsbild: Hat das Projekt kein Logo, muss jemand eines entwerfen und im Konsortium abstimmen.",
            "Funktionen: Logins, Datenbanken und Einreichungen brauchen Sicherheit und spätere Betreuung.",
            "Alte Inhalte: 300 Meldungen von Hand zu übertragen kann länger dauern als die Erstellung der Website.",
            "Freigaben: Drei Kommentarrunden mit acht Partnern kosten viel Arbeitszeit.",
          ],
        },
        { type: "p", text: "Den letzten Punkt haben Sie selbst in der Hand. Benennen Sie eine Person, die Kommentare sammelt und das letzte Wort hat." },
      ],
    },
    {
      id: "three-years",
      title: "Was kostet sie über drei Jahre?",
      body: [
        { type: "p", text: "Die Erstellung bezahlen Sie einmal. Updates und kleine Änderungen fallen jedes Jahr an. Hier ist eine Website mit drei Arten der Betreuung, gerechnet mit unseren eigenen Preisen." },
        {
          type: "table",
          caption: "Projektwebsite über drei Jahre, netto, ohne Hosting, Domain und Gebühren für das Redaktionssystem",
          head: ["Posten", "Care", "Einzelaufträge", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x 99 = 1,188; 16 x 85 = 1,360; 12 x 500 = 6,000. */
          rows: [
            ["Website", "4.500\u00a0€", "4.500\u00a0€", "4.500\u00a0€"],
            ["Erstes Jahr", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Zweites Jahr", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Drittes Jahr", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Summe", "8.064\u00a0€", "8.580\u00a0€", "22.500\u00a0€"],
          ],
        },
        { type: "p", text: "Care umfasst Updates, Kontrollen und drei Stunden für kleine Änderungen pro Jahr. Care Plus beginnt bei 500\u00a0€ pro Monat und enthält vier Stunden Arbeit in jedem Monat. Es passt also zu einer Website, die sich ständig ändert. Die Zahlen für Einzelaufträge gehen von 16 Stunden pro Jahr zu 85\u00a0€ aus. Diese Stundenzahl ist ein Beispiel. Bei Einzelaufträgen überwacht zwischendurch niemand die Website, Ihr eigenes Team muss Probleme also selbst bemerken." },
        { type: "p", text: "Standardhosting in Deutschland und eine Domain kosten etwa 105\u00a0€ pro Jahr. Das Redaktionssystem hat einen eigenen Preis. Sanity zum Beispiel ist kostenlos oder kostet im bezahlten Tarif für vier Personen 720\u00a0$ pro Jahr." },
        { type: "p", text: "Fragen Sie jeden Dienstleister nach den Kosten pro Jahr. Ein Angebot, das nur die Erstellung enthält, ist unvollständig." },
      ],
    },
    {
      id: "after-the-grant",
      title: "Was läuft nach der Förderung weiter?",
      body: [
        { type: "p", text: "Hosting, Domain, Lizenzen und Updates laufen weiter, solange die Website online ist. Fragen Sie Ihren Fördermittelgeber früh, ob er Kosten nach dem Ende der Förderung übernimmt. Wenn nicht, legen Sie fest, welcher Partner sie trägt." },
        { type: "p", text: ["Manche Einrichtungen machen das zur Bedingung. Die ", { label: "Universität Kassel", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " erlaubt Websites externer Agenturen nur in begründeten Ausnahmefällen. Hosting, Wartung und Sicherheit müssen dann für die gesamte Lebensdauer der Website finanziert sein."] },
        { type: "h3", text: "Kosten, die im Budget oft fehlen" },
        {
          type: "list",
          items: [
            "Fotos, Videos und kostenpflichtige Schriften",
            "Lizenzgebühren für das Redaktionssystem",
            "Eine unabhängige Prüfung der Barrierefreiheit, wenn Ihre Einrichtung sie verlangt",
            "Videos in Gebärdensprache und Texte in Leichter Sprache, wenn Sie eine Stelle des Bundes sind",
            "Ihre eigene Zeit, vor allem für das Einsammeln von Texten bei den Partnern",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Braucht ein Projekt in Horizont Europa eine eigene Website?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Stellen Sie zwei weitere Fragen. Bietet Ihre Universität oder Ihr Institut Projektseiten an? Brauchen die Partner eine neutrale Adresse, die keinem von ihnen gehört? Wenn eine Seite auf einer vorhandenen Website genügt, spart das jedes Jahr Geld." },
        { type: "p", text: ["Was eine solche Website zeigen muss: ", { label: "Regeln und Checkliste für Horizont Europa", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Können wir ohne Ausschreibung beauftragen?",
      body: [
        { type: "p", text: "Das hängt davon ab, wer Sie sind und welches Recht gilt. Fragen Sie Ihre Beschaffungsstelle, bevor Sie Angebote einholen. In Deutschland gelten unterschiedliche Wertgrenzen:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "Wie begründen wir den Preis?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Senden Sie eine kurze ", { label: "Leistungsbeschreibung", href: "/guides/website-specification" }, " an mehrere Dienstleister und verlangen Sie von allen dieselben Posten: Entwurf, Umsetzung, Prüfung der Barrierefreiheit, Schulung und Übergabe, Kosten pro Jahr und einen Stundensatz für Änderungen."] },
        { type: "p", text: "Bewahren Sie die Angebote auf, mit einem Absatz dazu, warum Sie sich für den Dienstleister entschieden haben. Ist ein Angebot viel günstiger, prüfen Sie, was fehlt, bevor Sie die Summen vergleichen." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institut: Auftragsbekanntmachung, 2025 (PDF, auf Englisch)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: Aufforderung zur Angebotsabgabe, Juni 2026 (PDF, auf Englisch)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Universität Kassel: Leitfaden für externe Webauftritte", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Unsere eigenen Preise",
    text: "Drei Einstiegspreise, und was nicht enthalten ist.",
    link: { label: "Angebote und Preise", href: "/pricing" },
  },
};
