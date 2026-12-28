import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Arbeitsweise",
  description:
    project?.work.description ??
    "Wie Interface Lab eine Forschungswebsite plant: keine Webanalyse, keine Anfragen an Dritte und fünf Fragen, die vor dem ersten Entwurf geklärt sind.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Wie wir arbeiten",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Sie können es an dieser Website überprüfen." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Vier Entscheidungen für diese Website",
    labels: { question: "Frage", choice: "Entscheidung", reason: "Grund" },
    items: [
      {
        question: "Zählen wir Besuche?",
        choice: "Keine Webanalyse",
        reason: "Ohne Tracking gibt es kein Cookie-Banner. Der Preis dafür: Wir sehen nur grobe Besuchszahlen und nicht, was auf einer Seite geschieht.",
      },
      {
        question: "Woher werden Schriften und Bilder geladen?",
        choice: "Von unserer eigenen Adresse",
        reason: "Sie kommen von interfacelab.pro, wie die Seite selbst, und Ihr Browser nimmt nur mit unserem Hoster Kontakt auf. So gibt es gegenüber Datenschutzbeauftragten weniger zu erklären. Öffnen Sie die Entwicklerwerkzeuge Ihres Browsers und prüfen Sie es.",
      },
      {
        question: "Wie funktioniert das Kontaktformular?",
        choice: "Über Ihr E-Mail-Programm",
        reason: "Das Formular schreibt eine E-Mail, die Sie selbst absenden. Das ist weniger bequem als ein normales Formular, dafür laufen keine Formulardaten über unsere Website.",
      },
      {
        question: "Was kann die Beschaffung ablegen?",
        choice: "Eine Seite, die sich als Dokument drucken lässt",
        reason: "Auch auf Papier behält die Seite für die Beschaffung ihre Fragen, Tabellen und ihr Datum.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Was wir klären, solange Änderungen wenig kosten",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Auf der einen Seite wir, auf der anderen Sie. Fünf Fragen sind vor dem ersten Entwurf geklärt.",
    items: [
      { title: "Wer gibt frei?", text: "Wir halten fest, welche Stelle worüber entscheidet. In Forschungseinrichtungen können mehr Menschen Nein sagen." },
      { title: "Wer pflegt die Inhalte?", text: "Wie viele Personen das sind und wie viel Erfahrung sie haben, entscheidet über das passende Redaktionssystem." },
      { title: "Wo dürfen Daten gespeichert werden?", text: "Ein Videoplayer, den der Datenschutz ablehnt, sollte gar nicht erst in den Entwurf kommen." },
      { title: "Wann ist die Website fertig?", text: "Beide Seiten prüfen anhand derselben schriftlichen Liste." },
      { title: "Wer ist in fünf Jahren verantwortlich?", text: "Jemand bezahlt die Domain und installiert die Updates. Diese Rolle soll im Übergabedokument stehen." },
    ],
  },

  closing: {
    title: "Sehen Sie an Ihrer Website, wie wir arbeiten",
    text: `Beginnen Sie mit einer technischen Prüfung für ${prices.review} netto. Sie behalten eine geordnete Liste von Verbesserungen.`,
    action: { label: "Prüfung anfragen", href: "/contact?offer=technical-review#form" },
    secondary: { label: "Mehr zur Prüfung", href: "/pricing#technical-review" },
  },
};
