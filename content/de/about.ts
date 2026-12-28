import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "Über die InterfaceLab OÜ",
  description: "Interface Lab ist die InterfaceLab OÜ, ein estnisches Unternehmen, eingetragen im März 2026. Wer wir sind, wie wir arbeiten und wann andere besser passen.",
  path: "/about",
};

export const about = {
  meta,
  title: "Forschung verdient bessere Websites",
  lead: "Wir möchten, dass Ihre Ergebnisse gefunden, gelesen und genutzt werden. Gestaltung, Code, Barrierefreiheit und KI kommen aus einem Team.",

  people: {
    id: "people",
    title: "Wer verantwortlich ist",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "Wir begleiten ein Projekt vom ersten Gespräch bis zur fertigen Website, und Sie sehen jede Woche Fortschritte. Braucht es zusätzliches Fachwissen, holen wir jemanden dazu. Das Angebot nennt die Person, und wir bleiben für das Ergebnis verantwortlich." },

  howWeWork: {
    id: "how-we-work",
    title: "Was Sie erwarten können",
    items: [
      { title: "Schriftlich", text: "Leistungsumfang, Preis und Entscheidungen." },
      { title: "Jede Woche", text: "Ein kurzer Bericht: erledigt, geplant, benötigt." },
      { title: "Bereit zur Übergabe", text: "Die Anleitung dafür wächst mit dem Projekt." },
      { title: "Mit weniger Seiten", text: "So bleibt weniger zu pflegen." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Wann andere besser passen",
    items: [
      { title: "Die kostenlose Projektseite Ihrer Universität reicht aus", text: "Nutzen Sie sie." },
      { title: `Ihr Budget liegt weit unter ${prices.project}`, text: "Nehmen Sie eine Vorlage." },
      { title: "Sie brauchen namentliche Referenzen", text: project?.texts.aboutReferences ?? "Wir können die Namen unserer Auftraggeber nicht nennen." },
      { title: "TYPO3 ist vorgeschrieben", text: "Wählen Sie einen spezialisierten Dienstleister." },
    ],
  },

  company: {
    id: "company",
    title: "Das Unternehmen",
    text: `${company.brand} ist die Marke der ${company.legalName}, eingetragen in Estland unter Nr.\u00a0${company.registerNumber}. Das Unternehmen baut Websites zum Festpreis für Forschungsprojekte und Institute, ab ${prices.project} netto.`,
    facts: [
      { label: "Eingetragen am", value: company.registeredOn },
      { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "Ihr Vertragspartner ist ein Unternehmen mit Sitz in der EU." },

  closing: { title: "Erzählen Sie uns von Ihrem Projekt", action: links.contact },
};
