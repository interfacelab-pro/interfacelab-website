import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "O spółce InterfaceLab OÜ",
  description: "Interface Lab to InterfaceLab OÜ, estońska spółka zarejestrowana w marcu 2026 r. Kim jesteśmy, jak pracujemy i kiedy wybrać innego wykonawcę.",
  path: "/about",
};

export const about = {
  meta,
  title: "Nauka zasługuje na lepsze strony internetowe",
  lead: "Chcemy, aby Państwa wyniki można było znaleźć, przeczytać i wykorzystać. Projekt graficzny, kod, dostępność i AI zapewnia jeden zespół.",

  people: {
    id: "people",
    title: "Osoba odpowiedzialna",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "Prowadzimy projekt od pierwszej rozmowy do gotowej strony, a postępy widzą Państwo co tydzień. Gdy potrzebna jest jeszcze jedna specjalizacja, włączamy odpowiednią osobę. Oferta podaje jej nazwisko, a za wynik nadal odpowiadamy my." },

  howWeWork: {
    id: "how-we-work",
    title: "Czego mogą Państwo oczekiwać",
    items: [
      { title: "Na piśmie", text: "Zakres, cena i decyzje." },
      { title: "Co tydzień", text: "Krótki raport: co zrobione, co dalej, co potrzebne." },
      { title: "Z możliwością odejścia", text: "Instrukcja przekazania powstaje razem z projektem." },
      { title: "Z mniejszą liczbą podstron", text: "Mniej treści do aktualizowania." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Kiedy wybrać kogoś innego",
    items: [
      { title: "Wystarcza bezpłatna strona projektu na Państwa uczelni", text: "Warto z niej skorzystać." },
      { title: `Budżet jest znacznie niższy niż ${prices.project}`, text: "Lepszy będzie szablon." },
      { title: "Potrzebują Państwo referencji z nazwami klientów", text: project?.texts.aboutReferences ?? "Nie możemy ujawniać nazw klientów." },
      { title: "TYPO3 jest obowiązkowe", text: "Lepsza będzie firma, która się w nim specjalizuje." },
    ],
  },

  company: {
    id: "company",
    title: "Spółka",
    text: `${company.brand} to marka spółki ${company.legalName}, zarejestrowanej w Estonii pod nr ${company.registerNumber}. Spółka tworzy w stałej cenie strony internetowe dla projektów badawczych i instytutów, od ${prices.project} netto.`,
    facts: [
      { label: "Data rejestracji", value: company.registeredOn },
      { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "Umowę zawierają Państwo ze spółką z siedzibą w UE." },

  closing: { title: "Prosimy opowiedzieć nam o projekcie", action: links.contact },
};
