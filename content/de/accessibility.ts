import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Erklärung zur Barrierefreiheit",
  description: "Nach welchem Standard interfacelab.pro gebaut ist, wie wir prüfen, Ergebnisse und bekannte Lücken und wie Sie eine Barriere melden.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Standard",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Diese Erklärung gilt für die Website ${company.domain}. Wir veröffentlichen sie freiwillig.` },
    ],
  },
  {
    id: "test",
    title: "Wie wir prüfen",
    body: [
      { type: "p", text: "Unsere Prüfung ist eine Selbstbewertung, durchgeführt mit Hilfe von KI-Werkzeugen. Sie umfasst alle Seiten der englischen Fassung:" },
      {
        type: "list",
        items: [
          "Bedienung nur mit der Tastatur",
          "Lesereihenfolge und Namen der Bedienelemente, ausgelesen aus dem Barrierefreiheitsbaum des Browsers",
          "Vergrößerung auf 200\u00a0% und 400\u00a0% sowie größere Textabstände",
          "Kontrast von Text, Feldern und Fokus",
          "die Einstellung für reduzierte Bewegung",
          "ein automatisches Prüfwerkzeug",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Ergebnisse und bekannte Lücken",
    body: [
      { type: "p", text: "Am 25. Dezember 2026 haben wir alle Seiten der englischen Fassung in Google Chrome geprüft, in einer Vorschau vor dem Start, nach WCAG 2.2, Stufen A und AA. Die Prüfung ergab einen Fehler, den wir behoben haben: Deutsche Begriffe waren nicht als deutsch ausgezeichnet. Das automatische Prüfwerkzeug axe-core 4.10.3 meldete keine Fehler." },
      { type: "p", text: "Danach hat sich die Gestaltung geändert. Am 26. Dezember 2026 haben wir diese Prüfungen auf allen Seiten der englischen Fassung im selben Browser wiederholt: automatisches Prüfwerkzeug, Bedienung mit der Tastatur, Kontrast, Vergrößerung, größerer Text und Textabstände. Später am selben Tag haben wir erneut geprüft und vier Punkte behoben: eine Fehlermeldung im Kontaktformular, die nicht immer angesagt wurde, zwei weitere fremdsprachige Begriffe ohne Auszeichnung, Spaltennamen, die in Tabellen auf Smartphones doppelt vorgelesen wurden, und eine Bildunterschrift, die im Modus mit hohem Kontrast schwer lesbar war." },
      { type: "p", text: "Diese Punkte sind offen:" },
      {
        type: "list",
        items: [
          "Wir haben noch nicht mit einem echten Screenreader geprüft, und es war kein Mensch mit Behinderung beteiligt.",
          "Wir haben noch nicht in Safari, in Firefox oder auf echten Smartphones geprüft.",
          ...(project ? [project.texts.picturesNote] : []),
          "Das Kontaktformular braucht ein E-Mail-Programm. Ohne ein solches Programm können Sie die E-Mail-Adresse und Ihren Text kopieren. Die Schaltflächen zum Kopieren brauchen JavaScript, die Adresse steht aber immer auf der Seite.",
        ],
      },
      { type: "p", text: "Eine solche Prüfung kann nicht jede Barriere finden. Wir behaupten deshalb nicht, dass diese Website den Standard vollständig erfüllt." },
    ],
  },
  {
    id: "report",
    title: "Problem melden",
    body: [
      { type: "p", text: ["Schreiben Sie an ", links.email, ". Nennen Sie uns die Seite, was Sie tun wollten und welchen Browser oder welche assistive Technologie Sie verwenden. Wir sagen Ihnen, was wir beheben können, und senden Ihnen den Inhalt in anderer Form, wenn Sie ihn früher brauchen."] },
      { type: "p", text: "Das Kontaktformular öffnet Ihr E-Mail-Programm. Wenn das bei Ihnen nicht funktioniert, nutzen Sie direkt die E-Mail-Adresse." },
    ],
  },
  {
    id: "company",
    title: "Wer diese Website veröffentlicht",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Erklärung zur Barrierefreiheit",
  lead: "Wenn hier etwas für Sie nicht funktioniert, möchten wir es wissen.",
  updated: "2026-12-26",
  sections,
};
