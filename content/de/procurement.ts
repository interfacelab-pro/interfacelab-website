import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Website für die Forschung: Beschaffung und Datenschutz",
  description: "Anbieterdaten, Preise, Hosting, Datenschutz, AV-Vertrag, Barrierefreiheit, Updates, Rechte und Übergabe. Eine Seite zum Weiterleiten oder Drucken.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "Wer ist unser Vertragspartner?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. Registernummer ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "Was kostet es?",
    answer: `Eine Projektwebsite kostet ab ${prices.project}, eine Institutswebsite ab ${prices.institute}, eine Plattform ab ${prices.platform}. Alle Preise netto.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Nach welchem Standard für Barrierefreiheit arbeiten Sie?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Anbieter",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `Die ${company.legalName} (osaühing), eine Gesellschaft mit beschränkter Haftung nach estnischem Recht. Interface Lab ist ihr Markenname.`,
        facts: [
          { label: "Register", value: `${company.registerName}, Nr.\u00a0${company.registerNumber}` },
          { label: "Eingetragen am", value: company.registeredOn },
          { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Vertreten durch", value: `${company.representative}, ${company.representativeRole}` },
          { label: "E-Mail", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Wer macht die Arbeit?",
        short: "Unser eigenes Team gestaltet, baut und prüft. Braucht ein Auftrag zusätzliches Fachwissen, holen wir jemanden dazu. Das Angebot nennt Ihre Ansprechperson, die Zuständigkeiten und alle Unterauftragnehmer.",
        answer: [
          { type: "p", text: `Ihr einziger Vertragspartner ist die ${company.legalName}. Wir prüfen die Arbeit der hinzugezogenen Fachleute und sind dafür verantwortlich wie für unsere eigene.` },
          { type: "p", text: "Die Zuständigkeiten im Angebot umfassen Gestaltung, Entwicklung und Prüfung der Barrierefreiheit." },
        ],
      },
      {
        id: "references",
        question: "Welche Referenzen haben Sie?",
        short:
          project?.texts.referencesShort ??
          "Die Namen unserer Auftraggeber können wir nicht nennen. Unsere bisherige Arbeit liegt in der öffentlich geförderten Forschung: Gestaltung und Entwicklung von Websites, ein Redaktionssystem und Präsentationsmaterial.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "Die Arbeit umfasste:" },
          {
            type: "list",
            items: [
              "Gestaltung und Entwicklung von Websites",
              "Code auf GitHub mit Versionsverlauf, Bereitstellung über Vercel",
              "Sanity als Redaktionssystem, eingerichtet für die Personen, die Inhalte pflegen",
              "Präsentationsbroschüre mit Vorlage",
            ],
          },
          { type: "p", text: `Das Unternehmen wurde am ${company.registeredOn} eingetragen. Umsätze aus früheren Jahren können wir nicht nachweisen, und wir werben nicht mit Zertifikaten. Wenn Ihr Verfahren eines von beiden verlangt, erfüllen wir die Voraussetzungen nicht.` },
        ],
      },
      {
        id: "insurance",
        question: "Sind Sie versichert?",
        short: `Nein. Die ${company.legalName} hat derzeit keine Betriebshaftpflichtversicherung. Wenn Sie eine verlangen, sagen Sie es uns vor dem Angebot.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Preise und Zahlung",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Weitere Preise, netto",
            head: ["Posten", "Preis"],
            rows: [
              ["Technische Prüfung einer vorhandenen Website", prices.review],
              ["Arbeit außerhalb des vereinbarten Umfangs", `${prices.hourly} pro Stunde`],
              ["Wartung, Care", `${prices.careMonth} pro Monat (${prices.careYear} pro Jahr)`],
              ["Wartung, Care Plus", `ab ${prices.carePlusMonth} pro Monat (ab ${prices.carePlusYear} pro Jahr)`],
            ],
          },
          { type: "p", text: ["Das Angebot nennt einen Festpreis, mit Entwurf und Umsetzung als getrennten Posten. Enthalten sind, in dem Umfang, den das Angebot nennt: Texte und Übersetzung, Umzug alter Inhalte, barrierefreie PDFs und unsere Prüfung der Barrierefreiheit. Nicht enthalten sind: Fotos, Videos, kostenpflichtige Bilder und Schriften, Deutsche Gebärdensprache und Leichte Sprache, Rechtstexte sowie Gebühren für Hosting, Domain und Lizenzen. ", { label: "Die drei Angebote vergleichen", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Entwickeln Sie auch eine App?",
        short: "Ja, für Android und iOS, wenn Ihr Websiteprojekt eine braucht. Wir bieten sie gesondert an.",
        answer: [
          { type: "p", text: "Viele Projekte brauchen nur eine gute Website. Eine App kann sinnvoll sein für die Arbeit ohne Netz, für Sensoren oder für regelmäßige Aufgaben der Teilnehmenden." },
          { type: "p", text: "Die Konten bei Apple und Google sollten Ihrer Einrichtung gehören, nicht uns. Apple verlangt 99 US-Dollar im Jahr, Google einmalig 25 US-Dollar. Einigen öffentlichen und gemeinnützigen Einrichtungen sowie Bildungseinrichtungen kann Apple die Gebühr erlassen. Jeder Store entscheidet selbst, ob er eine App annimmt." },
          { type: "p", text: "Öffentliche Stellen müssen in der Regel auch ihre Apps barrierefrei gestalten und dafür eine eigene Erklärung veröffentlichen. Unser Angebot für die App nennt, wie wir sie prüfen." },
          { type: "p", text: "Eine App kann personenbezogene Daten erfassen, und Push-Nachrichten laufen in der Regel über Apple oder Google. Beziehen Sie deshalb Ihre Datenschutzbeauftragten früh ein." },
          { type: "p", text: "Beide Stores erhöhen regelmäßig ihre technischen Anforderungen. Planen Sie Updates nach dem Start ein und legen Sie fest, was nach dem Projektende mit der App geschieht. Unsere Wartungspakete gelten für Websites. Die Betreuung einer App vereinbaren wir gesondert." },
        ],
      },
      {
        id: "vat",
        question: "Ist die Umsatzsteuer enthalten?",
        short: `Nein. Alle Preise sind netto. Die ${company.legalName} hat derzeit keine Umsatzsteuer-ID.`,
        answer: [
          { type: "p", text: "Das Angebot zeigt, wie die Umsatzsteuer für Ihre Einrichtung und Ihr Land behandelt wird." },
        ],
      },
      {
        id: "payment",
        question: "Wann zahlen wir?",
        short: "Öffentliche Einrichtungen und geförderte Projekte zahlen nach Abnahme jeder Teilleistung. Private Organisationen zahlen 70\u00a0% vor dem Start, einschließlich einer Anzahlung.",
        answer: [
          { type: "p", text: "Öffentliche Einrichtungen und geförderte Projekte: 40\u00a0% für den Entwurf, 40\u00a0% für die Umsetzung und 20\u00a0% nach dem Start." },
          { type: "p", text: "Private Organisationen: 30\u00a0% bei Auftragserteilung, 40\u00a0% bei Freigabe des Entwurfs und 30\u00a0% zum Start." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "Wie lange dauert es?",
        short: "Das schriftliche Angebot enthält einen Zeitplan, der sich nach Ihrem Starttermin richtet.",
        answer: [
          { type: "p", text: "Zwei Dinge beeinflussen ihn am stärksten: wann Ihre Texte und Bilder eintreffen und wie schnell Ihre Partner freigeben." },
        ],
      },
      {
        id: "scope-changes",
        question: "Was, wenn sich der Umfang ändert?",
        short: `Änderungen bieten wir zuerst schriftlich an, zu ${prices.hourly} netto pro Stunde. Ohne Ihre schriftliche Zustimmung bleiben Umfang und Preis unverändert.`,
      },
      {
        id: "defects",
        question: "Was, wenn das Ergebnis nicht dem Angebot entspricht?",
        short: "Interface Lab beseitigt Mängel an der eigenen Arbeit kostenlos, mindestens 30 Tage lang nach dem Start.",
        answer: [
          { type: "p", text: "Das Angebot nennt den genauen Zeitraum. Es enthält auch die Abnahmekriterien, nach denen beide Seiten prüfen. Ihre gesetzlichen Rechte bleiben unberührt." },
        ],
      },
      {
        id: "cancellation",
        question: "Können wir während des Projekts kündigen?",
        short: "Ja. Die Kosten hängen vom Projektstand und von Ihrem Zahlungsplan ab.",
        answer: [
          { type: "p", text: `Öffentliche Einrichtungen und geförderte Projekte zahlen die abgenommenen Teilleistungen und die bereits geleisteten Stunden für die nächste, zu ${prices.hourly} pro Stunde.` },
          { type: "p", text: `Andere private Organisationen, die vor der Freigabe des Entwurfs kündigen, verlieren die Anzahlung von 30\u00a0%. Mehr stellen wir nicht in Rechnung. Nach der Freigabe berechnen wir alle seit dem Auftrag geleisteten Stunden zu ${prices.hourly} pro Stunde und ziehen alles ab, was Sie gezahlt haben, auch die Anzahlung. Insgesamt zahlen Sie nie mehr als den vereinbarten Preis.` },
          { type: "p", text: `Beispiel: Eine Projektwebsite kostet ${prices.project} netto, und Sie haben 1.350\u00a0€ angezahlt. Sie kündigen nach der Freigabe des Entwurfs, vor der zweiten Zahlung. Wir haben 40 Stunden gearbeitet, das sind 3.400\u00a0€. Wir ziehen die 1.350\u00a0€ ab, und Sie zahlen 2.050\u00a0€.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hosting und Datenschutz",
    questions: [
      {
        id: "hosting",
        question: "Wo wird die Website gehostet?",
        short: "Auf den Servern eines Hosters, den wir mit Ihnen auswählen. Wenn die Website in der EU bleiben muss, nehmen wir einen europäischen Hoster.",
        answer: [
          { type: "p", text: "Ohne EU-Vorgabe ist Cloudflare eine gute Wahl. Es schützt vor Überlastungsangriffen und verschlüsselt jede Verbindung. Es liefert Seiten aus Rechenzentren in mehr als 300 Städten aus, sodass sie auch bei Partnern in anderen Ländern schnell laden. Es ist nach ISO 27001 zertifiziert. Cloudflare ist ein US-Unternehmen, und Daten können außerhalb der EU verarbeitet werden." },
          { type: "p", text: "Wenn Ihre Regeln Hosting in der EU verlangen, nutzen wir einen europäischen Anbieter mit Rechenzentrum in der EU oder Ihre eigenen Server. Das Angebot nennt Anbieter und Standort. So kennen Sie beides, bevor Sie unterschreiben." },
          { type: "p", text: "Das betrifft den Hoster. Das Redaktionssystem, die Sicherung des Codes und das KI-Werkzeug können Daten außerhalb der EU verarbeiten. Wenn Ihre Regeln das ausschließen, sagen Sie es uns vor dem Angebot, damit wir andere Möglichkeiten prüfen können." },
          { type: "p", text: "Das Hosting-Konto und die Domain laufen auf Ihren Namen: Wir richten sie ein, und Sie schließen den Vertrag. Dort läuft die Website. GitHub bewahrt nur eine Sicherung des Codes auf." },
        ],
      },
      {
        id: "subprocessors",
        question: "Wer verarbeitet noch Daten?",
        short: "Der Hoster und das Redaktionssystem, die wir mit Ihnen auswählen, GitHub als Sicherung des Codes und Anthropic für KI-Unterstützung bei Texten. Das Angebot nennt alle.",
        answer: [
          { type: "p", text: "So sieht es bei einer Projekt- oder Institutswebsite üblicherweise aus. Das Angebot führt die Anbieter für Ihre Website auf." },
          {
            type: "table",
            caption: "Übliche Anbieter",
            head: ["Dienst", "Unternehmen", "Ort der Daten"],
            rows: [
              ["Website und Server-Protokolle", "Mit Ihnen ausgewählt", "Im Angebot genannt, auf Wunsch in der EU"],
              ["Redaktionssystem (CMS)", "Mit Ihnen ausgewählt, zum Beispiel Sanity US Inc., USA", "Bei Sanity: Belgien (Hauptstandort) und USA, mit zwischengespeicherten Kopien in anderen Ländern"],
              ["Sicherung und Versionsverlauf des Codes", "GitHub, Inc., USA", "USA und andere Länder"],
              ["KI-Unterstützung bei Recherche und Texten (Claude)", "Anthropic, USA oder Irland, je nach Vertrag", "Im Angebot genannt"],
              ["Monatlicher Export der Inhalte, mit Wartungspaket", "Im Angebot genannt", "EU"],
            ],
          },
          { type: "p", text: "GitHub bewahrt eine Sicherung des Codes mit allen früheren Versionen auf, und unser Team arbeitet dort daran. GitHub erhält keine Daten über die Besuchenden Ihrer Website. Gespeichert werden die Namen und E-Mail-Adressen der Personen, die am Code arbeiten, und Texte, die Teil des Codes sind. Im Angebot steht, wessen GitHub-Konto verwendet wird und welcher Vertrag gilt." },
          { type: "p", text: "Sanity ist eine Möglichkeit für das Redaktionssystem. Wir können auch ein anderes verwenden oder eines für Ihr Projekt bauen. Die Wahl kann den Preis ändern, und das Angebot nennt sie." },
          { type: "p", text: "Wenn Sie sich für Sanity entscheiden, nennen dessen Standardbedingungen die Sanity US Inc., San Francisco, als Vertragspartner. Nach Angaben von Sanity läuft die Datenbank für Inhalte derzeit in Belgien, auf Google Cloud. Sanity nennt auch die USA als Ort der Verarbeitung, und einige der eingesetzten Anbieter sitzen in den USA. Der Auftragsverarbeitungsvertrag enthält die Standardvertragsklauseln der EU." },
          { type: "p", text: "Sanity speichert die Inhalte der Website, auch Namen und Fotos, die Sie veröffentlichen, und die Konten Ihrer Redaktion. Bei einer Standardwebsite haben die Besuchenden keine Verbindung zu Sanity: Inhalte, Bilder und Dateien werden beim Erstellen der Website zu Ihrem Hoster kopiert. Braucht Ihre Website eine direkte Verbindung, steht das im Angebot." },
          { type: "p", text: ["Das Sanity-Konto gehört Ihnen, und Sie schließen den Vertrag mit Sanity. ", { label: "Liste der Unterauftragsverarbeiter von Sanity (auf Englisch)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "Bei einer Standardwebsite fallen diese personenbezogenen Daten an:" },
          {
            type: "table",
            caption: "Personenbezogene Daten bei einer üblichen Projekt- oder Institutswebsite",
            head: ["Daten", "Zweck", "Empfänger"],
            rows: [
              ["IP-Adresse und Zeitpunkt des Zugriffs", "Auslieferung und Sicherheit", "Hoster"],
              ["Eingaben im Kontaktformular", "Beantwortung der Anfrage", "Hoster, bei Bedarf ein E-Mail-Dienst, dann Ihr Postfach"],
              ["Namen, Fotos und Kontaktdaten, die Sie veröffentlichen", "Inhalte Ihrer Website", "Redaktionssystem, Hoster und Anthropic, wenn KI für Texte mit diesen Daten genutzt wird"],
              ["Namen, E-Mail- und IP-Adressen der Redaktion", "Anmeldung im Redaktionssystem", "Redaktionssystem"],
            ],
          },
          { type: "p", text: "Eine Plattform kann mehr verarbeiten. Diese Datenfelder listen wir mit Ihnen auf, bevor der Entwurf beginnt." },
        ],
      },
      {
        id: "ai",
        question: "Setzen Sie KI ein?",
        short: "Ja. Wir nutzen Claude vom US-Unternehmen Anthropic, um schneller zu recherchieren und Texte zu entwerfen. Unser Team steuert die KI und prüft jeden Text.",
        answer: [
          { type: "p", text: "Wir geben die Richtung vor, prüfen die Fakten anhand ihrer Quellen und überarbeiten die Formulierungen. Nichts geht online, bevor Sie es freigeben." },
          { type: "p", text: "Im Angebot steht, welcher Vertrag gilt und wo die Daten verarbeitet werden. Wenn Sie keine KI für Ihre Texte möchten, sagen Sie es uns vor dem Angebot. Das kann den Preis ändern." },
        ],
      },
      {
        id: "processor-contract",
        question: "Gibt es einen Auftragsverarbeitungsvertrag (AV-Vertrag)?",
        short: "Ja. Interface Lab unterschreibt ihn, bevor es für Sie auf personenbezogene Daten zugreift. Sie können uns Ihr eigenes Muster senden.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Konten bei externen Anbietern, etwa beim Hoster, laufen auf Ihren Namen. Deren Standardverträge zur Auftragsverarbeitung schließen Sie selbst online ab." },
        ],
      },
      {
        id: "cookies",
        question: "Braucht die Website ein Cookie-Banner?",
        short: "In der Standardausführung nicht: keine Webanalyse, keine eingebetteten Videos oder Karten, keine Schriften von anderen Adressen.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Wenn Sie einen Dienst wünschen, der eine Einwilligung braucht, sagen wir es Ihnen, bevor wir ihn einbauen. So können Ihre Datenschutzbeauftragten entscheiden." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Barrierefreiheit",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "Die Stufe ist in jedem Angebot dieselbe." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "Wie prüfen Sie, und was erhalten wir?",
        short: "Wir prüfen von Hand und mit einem Werkzeug und geben Ihnen einen schriftlichen Bericht. Es ist unsere eigene Prüfung, keine unabhängige.",
        answer: [
          { type: "p", text: "Wir prüfen jeden Seitentyp mit der Tastatur, mit einem Screenreader, bei 400\u00a0% Vergrößerung, auf Kontraste und mit einem automatischen Prüfwerkzeug." },
          { type: "p", text: "Der Bericht nennt Datum, Seiten, Methode und offene Punkte. Sie können ihn für Ihre Erklärung zur Barrierefreiheit verwenden." },
          { type: "p", text: "Unsere Prüfung ist in jedem Angebot enthalten. Brauchen Sie eine Prüfung durch eine unabhängige Stelle, ist das ein eigener Posten." },
          { type: "p", text: ["Unsere eigene Website haben wir noch nicht mit einem echten Screenreader geprüft. Ihre ", { label: "Erklärung zur Barrierefreiheit", href: "/accessibility" }, " führt alle offenen Punkte auf."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "Wofür bleiben wir verantwortlich?",
        short: "Sie veröffentlichen die Erklärung zur Barrierefreiheit und sind für die Inhalte verantwortlich, die Sie später ergänzen.",
        answer: [
          { type: "p", text: "Neue Bilder, Tabellen und PDF-Dateien können neue Barrieren schaffen. Das ist Thema unserer Schulung." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Diese Erläuterungen sind in unserem Preis nicht enthalten. ", { label: "Welche Regeln zur Barrierefreiheit gelten", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Sicherheit und Wartung",
    questions: [
      {
        id: "updates",
        question: "Wer installiert Updates?",
        short: "Interface Lab, bis 30 Tage nach dem Start. Danach wählen Sie: ein Wartungspaket, Ihre IT-Abteilung oder Einzelaufträge.",
        answer: [
          { type: "p", text: `Ihre IT-Abteilung würde mit unserer schriftlichen Anleitung arbeiten. Einzelaufträge kosten ${prices.hourly} pro Stunde, und dazwischen überwacht niemand die Website.` },
          { type: "p", text: "Bitte benennen Sie vor dem Start eine verantwortliche Person. Eine Website ohne Updates wird zum Sicherheitsrisiko." },
          {
            type: "table",
            caption: "Wartungspakete, netto",
            head: ["Posten", care.name, carePlus.name],
            rows: [
              ["Preis", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Updates", "Vier Runden pro Jahr, dazu kritische Sicherheitsupdates", "Jeden Monat, dazu kritische Sicherheitsupdates"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Zusatzarbeit", `${prices.hourly} pro Stunde, vorher schriftlich vereinbart`, `${prices.hourly} pro Stunde, vorher schriftlich vereinbart`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Was jedes Paket enthält", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Wer macht Sicherungen?",
        short: "Der Hoster sichert die Website, wie im Angebot angegeben. GitHub bewahrt den Code auf. Die Inhalte im Redaktionssystem brauchen einen eigenen Export.",
        answer: [
          { type: "p", text: "Im Angebot steht, wie oft der Hoster Sicherungen macht und wie lange er sie aufbewahrt. GitHub bewahrt jede frühere Version des Codes auf, aber nicht die Inhalte des Redaktionssystems." },
          { type: "p", text: "Unsere Wartungspakete enthalten einen monatlichen Export Ihrer Inhalte, und die letzten zwölf Exporte werden in der EU aufbewahrt. Ohne Paket muss Ihr Team die Inhalte selbst exportieren, sofern das Angebot keine andere Sicherung nennt." },
        ],
      },
      {
        id: "incidents",
        question: "Was geschieht bei einem Sicherheitsvorfall?",
        short: "Wir schreiben Ihnen unverzüglich eine E-Mail, wenn wir von einem Vorfall erfahren, der Ihre Website oder deren Daten betrifft.",
        answer: [
          { type: "p", text: "Wir sagen Ihnen, was wir wissen, was wir tun und was Sie entscheiden müssen. Die Einzelheiten stehen im Auftragsverarbeitungsvertrag." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Rechte und Übergabe",
    questions: [
      {
        id: "rights",
        question: "Welche Rechte erhalten wir an Code und Gestaltung?",
        short: "Ab der letzten Zahlung haben Sie die ausschließlichen, zeitlich und räumlich unbeschränkten Nutzungsrechte an allem, was wir für Sie erstellen. Für einige Teile, etwa Open-Source-Software, gelten weiterhin eigene Bedingungen.",
        answer: [
          { type: "p", text: `Bis zur letzten Zahlung bleiben die Rechte bei der ${company.legalName}. Die Website dürfen Sie ab dem Start nutzen.` },
          { type: "p", text: "Auch für gekaufte Schriften oder Bilder gelten eigene Bedingungen, ebenso für das Redaktionssystem, wenn es ein gemieteter Dienst ist. Das Angebot führt diese Teile auf." },
        ],
      },
      {
        id: "handover",
        question: "Was erhalten wir?",
        short: "Code, Design-Dateien, Konten, Anleitung, den Bericht zur Barrierefreiheit und eine Schulung. Ein anderer Dienstleister kann damit weiterarbeiten.",
        answer: [
          { type: "p", text: "Den Quellcode erhalten Sie mit seinem Änderungsverlauf. Die Konten für Hosting, Domain und ein gemietetes Redaktionssystem laufen auf Ihren Namen. Wenn wir das Redaktionssystem bauen, erhalten Sie seinen Code. Die Anleitung ist schriftlich und behandelt die Pflege und Aktualisierung der Website. Die Schulung ist für Ihre Redaktion." },
        ],
      },
      {
        id: "continuity",
        question: "Was, wenn es Interface Lab nicht mehr gibt?",
        short: "Ihre Website läuft nicht auf unseren Servern. Hosting und Domain laufen auf Ihren Namen, und andere können die Entwicklung fortführen.",
        answer: [
          { type: "p", text: "Bei der Übergabe erhalten Sie den Code und die Anleitung, und die Inhalte lassen sich aus dem Redaktionssystem exportieren. Die Technik wählen wir für jedes Projekt, zum Beispiel Next.js oder Astro. Das Angebot nennt sie, damit andere wissen, womit sie weiterarbeiten." },
          { type: "p", text: "Dasselbe gilt, wenn Sie uns verlassen möchten. Sie entziehen uns den Zugang und brauchen keine Erlaubnis von uns." },
          { type: "p", text: "Wir sind ein junges Unternehmen, die Frage ist also berechtigt. Schließen Sie die Übergabe zum Start ab, auch wenn Sie die Wartung bei uns buchen." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Unterlagen",
    questions: [
      {
        id: "available-documents",
        question: "Was können wir anfordern?",
        short: "Ein schriftliches Angebot, nach dem ersten Gespräch. Unsere Unternehmensdaten sind im estnischen Handelsregister öffentlich einsehbar.",
        answer: [
          { type: "p", text: [`Suchen Sie im Register nach der Nummer ${company.registerNumber}. Ebenfalls öffentlich sind diese Seiten der Website: `, links.legalNotice, ", ", links.privacy, " und ", { label: "Erklärung zur Barrierefreiheit", href: "/accessibility" }, "."] },
        ],
      },
      {
        id: "missing-question",
        question: "Fehlt Ihre Frage?",
        short: ["Schreiben Sie an ", links.email, " oder senden Sie Ihre eigene Checkliste. Wir füllen sie aus, auch bei den Punkten, die wir nicht erfüllen."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Für Beschaffung und Datenschutz",
  lead: "Jemand aus Ihrem Haus möchte bei uns eine Website beauftragen? Hier stehen Antworten für Beschaffung, Datenschutz, IT und Barrierefreiheit.",
  companyLine: `${company.legalName}, Registernummer ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: Informationen für Beschaffung und Datenschutz",
      /** Add the canonical address after this sentence. */
      body: "Diese Seite beantwortet Fragen zu Preis, Hosting, personenbezogenen Daten, Barrierefreiheit und Übergabe einer Website von Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Fragen: ${company.email}`,
};
