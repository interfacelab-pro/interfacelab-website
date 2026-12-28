import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Webdesign, Entwicklung und Wartung für die Forschung",
  description: "Was wir für Forschungsprojekte und Institute tun: Webdesign, Entwicklung, Barrierefreiheit, Wartung, Umzug und Apps für Android und iOS.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration" | "apps";
  title: string;
  text: string;
  /** A condition that must stay visible. */
  limit?: string;
  receive: string;
  link?: Link;
  /** Folded. */
  details: RichText;
  need: string;
};

const items: Service[] = [
  {
    id: "design",
    title: "Gestaltung",
    text: "Acht Partner schicken acht Logos und einen Ordner voller Texte. Wir ordnen alles und gestalten dann jeden Seitentyp.",
    receive: "Seitenstruktur und freigegebene Entwürfe.",
    details: "Zuerst klären wir, wer die Website besucht und was dort gesucht wird. Die Entwürfe gelten für Smartphone und Desktop. Ab der Institutswebsite erhalten Sie auch ein Logo und Gestaltungsrichtlinien.",
    need: "eine Person, die alle Kommentare sammelt und entscheidet.",
  },
  {
    id: "build",
    title: "Umsetzung",
    text: "Ihr Team soll eine Meldung veröffentlichen können, ohne jemanden aus der Entwicklung anzurufen. Technik und Redaktionssystem wählen wir passend zu Ihrem Projekt.",
    receive: "die Website, ihren Code, Anleitung und Schulung.",
    details: "Bei der Technik sind Next.js und Astro zwei von mehreren Möglichkeiten. Das Redaktionssystem kann Sanity sein, ein anderes Produkt oder eines, das wir für Sie bauen. Es hat Felder für Meldungen, Personen, Veranstaltungen und Publikationen. Das Layout bleibt erhalten, auch wenn viele Personen Inhalte pflegen.",
    need: "Texte oder Stichpunkte, Bilder und eine Person aus der künftigen Redaktion, die das System früh ausprobiert.",
  },
  {
    id: "accessibility",
    title: "Barrierefreiheit",
    text: "Eine Erklärung zur Barrierefreiheit braucht Fakten. Wir prüfen die fertigen Seiten mit Tastatur, Screenreader und einem automatischen Werkzeug.",
    receive: "einen datierten Bericht mit Methode und offenen Punkten.",
    details: [
      "Die Fakten sind: was wann geprüft wurde und was noch offen ist. Kontraste und Struktur prüfen wir schon früher, im Entwurf. ",
      { label: "So prüfen wir die Barrierefreiheit", href: "/procurement#accessibility" },
    ],
    need: "die Regeln, die für Ihre Einrichtung gelten, bestätigt von Ihrer Rechtsabteilung.",
  },
  {
    id: "maintenance",
    title: "Wartung",
    text: "Die Förderung endet, die Website bleibt online. Wir installieren Updates, überwachen die Website und erledigen kleine Änderungen.",
    receive: "ein Wartungspaket oder Arbeit auf Stundenbasis.",
    link: { label: "Preise für die Wartung", href: "/pricing#maintenance" },
    details: "Wenn Ihre IT-Abteilung das übernehmen kann, überlassen Sie es ihr.",
    need: "den Namen der Person, die nach dem Projekt für die Website verantwortlich ist.",
  },
  {
    id: "migration",
    title: "Umzug",
    text: "Niemand betreut das alte System mehr, oder niemand kennt das Passwort. Wir übertragen die vereinbarten Seiten und leiten ihre alten Links um.",
    limit: "In allen drei Angeboten enthalten.",
    receive: "eine Liste der Seiten, übertragene Inhalte und Weiterleitungen.",
    details: [
      "Wir listen die vorhandenen Seiten auf und vereinbaren mit Ihnen, was bleibt. Wenn Sie über die alte Adresse verfügen, führen Links zu übertragenen Seiten auf die neuen. Das Angebot nennt die Zahl der Seiten, die wir übertragen. ",
      { label: "Was jedes Angebot enthält", href: "/pricing#included" },
    ],
    need: "Zugang zur alten Website oder zu ihrem Hosting und eine Entscheidung, was gelöscht werden darf. Ohne Zugang suchen wir zuerst einen anderen Weg.",
  },
  {
    id: "apps",
    title: "Apps",
    text: "Manche Projekte brauchen neben der Website eine App, etwa um Daten ohne Internetverbindung zu erfassen. Wir entwickeln sie für Android und iOS.",
    limit: "Eine Ergänzung zu Ihrer Website, gesondert angeboten.",
    receive: "die App, ihren Code und eine Anleitung.",
    link: { label: "Nach einer App fragen", href: "/contact?offer=app#form" },
    details: [
      "Oft genügt eine gute Website, und das sagen wir Ihnen dann auch. Eine App hilft bei der Arbeit ohne Netz, beim Einsatz von Sensoren oder bei regelmäßigen Aufgaben für Teilnehmende. App und Website können dasselbe Redaktionssystem nutzen. ",
      { label: "Was Sie vor dem Auftrag für eine App wissen sollten", href: "/procurement#apps" },
    ],
    need: "eine Beschreibung, was man mit der App tun soll, und Konten bei Apple und Google auf den Namen Ihrer Einrichtung.",
  },
];

export const services = {
  meta,
  title: "Was wir für Projekte und Institute tun",
  lead: "Jede Leistung endet mit etwas, das Ihnen bleibt.",
  labels: { receive: "Sie erhalten:", need: "Wir brauchen von Ihnen:", fold: "Details und Ihr Beitrag" },
  items,
  closing: { title: "Was das kostet", action: buttons.seePrices },
};
