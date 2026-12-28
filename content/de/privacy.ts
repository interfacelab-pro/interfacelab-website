import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Datenschutzerklärung",
  description: "Diese Website setzt keine Cookies und nutzt keine Webanalyse. Was Hoster und Postfach verarbeiten, auf welcher Rechtsgrundlage, und Ihre Rechte.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "Kurz gefasst",
    body: [
      {
        type: "list",
        items: [
          "Diese Website setzt keine Cookies und speichert nichts auf Ihrem Gerät.",
          "Sie nutzt keine Webanalyse und lädt nichts von Websites anderer Unternehmen.",
          "Der Hoster verarbeitet Ihre IP-Adresse, weil er ohne sie keine Seite ausliefern kann.",
          "Wenn Sie uns schreiben, verwenden wir Ihre Angaben, um Ihnen zu antworten.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Wer verantwortlich ist",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, vertreten durch ${company.representative}. E-Mail: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Wenn Sie diese Website besuchen",
    body: [
      { type: "p", text: "Ihr Browser sendet technische Daten an den Server: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite sowie die Art des Browsers und des Betriebssystems. Der Hoster braucht diese Daten, um die Seite auszuliefern und Angriffe zu erkennen." },
      { type: "p", text: "Rechtsgrundlage ist unser berechtigtes Interesse an einer funktionierenden und sicheren Website, Artikel 6 Absatz 1 Buchstabe f DSGVO." },
      { type: "p", text: ["Diese Website wird von Cloudflare, Inc., 101 Townsend St., San Francisco, USA, gehostet. Cloudflare liefert jede Seite aus einem seiner Rechenzentren aus, meist aus einem in Ihrer Nähe. Ihre Daten können daher außerhalb des Europäischen Wirtschaftsraums verarbeitet werden, auch in den USA. Ein Auftragsverarbeitungsvertrag ist Teil der Vertragsbedingungen von Cloudflare. Für Übermittlungen in die USA stützt sich Cloudflare auf den Datenschutzrahmen EU-USA (EU-U.S. Data Privacy Framework) und, falls dieser nicht gilt, auf die Standardvertragsklauseln der EU. ", { label: "Auftragsverarbeitungsvertrag von Cloudflare (auf Englisch)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "Wir führen keine eigenen Server-Protokolle. Cloudflare zeigt uns Gesamtwerte, zum Beispiel die Zahl der Anfragen und die Länder, aus denen sie kommen." },
    ],
  },
  {
    id: "form",
    title: "Wenn Sie das Kontaktformular nutzen",
    body: [
      { type: "p", text: "Das Formular arbeitet nur in Ihrem Browser. Es überträgt Ihre Eingaben in eine E-Mail und öffnet Ihr E-Mail-Programm. Wir erhalten erst etwas, wenn Sie diese E-Mail selbst absenden." },
    ],
  },
  {
    id: "email",
    title: "Wenn Sie uns eine E-Mail senden",
    body: [
      { type: "p", text: "Wir verarbeiten Ihre Adresse, Ihren Namen und Ihre Nachricht, um Ihnen zu antworten und, wenn Sie es wünschen, ein Angebot vorzubereiten. Unser E-Mail-Anbieter verarbeitet diese Nachrichten in unserem Auftrag." },
      { type: "p", text: ["Unser E-Mail-Anbieter ist Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Zypern. Ein Auftragsverarbeitungsvertrag ist Teil der Vertragsbedingungen. Hostinger setzt für seine Dienste andere Unternehmen ein. Wenn Daten den Europäischen Wirtschaftsraum verlassen, gelten nach dem Vertrag die Standardvertragsklauseln der EU. ", { label: "Auftragsverarbeitungsvertrag von Hostinger (auf Englisch)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe b DSGVO, wenn es in Ihrer Nachricht um einen Vertrag oder ein Angebot geht. Sonst ist es unser berechtigtes Interesse, Ihnen zu antworten, Artikel 6 Absatz 1 Buchstabe f DSGVO." },
      { type: "p", text: "Wir löschen Anfragen, wenn sie erledigt sind und kein Gesetz die Aufbewahrung verlangt. Verträge und Rechnungen bewahren wir für die gesetzlichen Fristen auf." },
    ],
  },
  {
    id: "links",
    title: "Links zu anderen Websites",
    body: [
      { type: "p", text: "Andere Websites erhalten nur dann Daten, wenn Sie einem Link dorthin folgen. Dann gelten deren eigene Datenschutzregeln." },
    ],
  },
  {
    id: "rights",
    title: "Ihre Rechte",
    body: [
      { type: "p", text: "Sie können von uns Auskunft über Ihre Daten verlangen, ihre Berichtigung oder Löschung, die Einschränkung der Verarbeitung und eine Kopie in einem gängigen Format. Einer Verarbeitung, die auf unserem berechtigten Interesse beruht, können Sie widersprechen. Eine E-Mail genügt." },
      { type: "p", text: ["Sie können sich auch bei einer Aufsichtsbehörde beschweren, zum Beispiel an Ihrem Wohnort. In Estland ist das die ", { label: "Datenschutzbehörde Andmekaitse Inspektsioon (auf Englisch)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "Sie müssen uns keine Daten geben, aber ohne Antwortadresse können wir nicht antworten. Wir treffen keine automatisierten Entscheidungen über Sie." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Datenschutzerklärung",
  lead: "Was mit Ihren Daten geschieht, wenn Sie diese Website lesen oder uns schreiben.",
  updated: "2026-12-28",
  languageChoice: "Wenn Sie die Startseite öffnen, liest der Server die Sprache Ihres Browsers und Ihr Land, um die passende Sprachfassung zu wählen. Er speichert diese Angaben nicht.",
  sections,
};
