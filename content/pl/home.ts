import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Strony internetowe projektów badawczych | Interface Lab",
  description: `Strony internetowe dla projektów badawczych i instytutów, od ${prices.project} netto. Hosting, ochrona danych i dostępność na jednej stronie.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Strony internetowe dla badań finansowanych publicznie",
    lead: "Interface Lab projektuje i buduje strony dla projektów i instytutów oraz odpowiada na pytania działu zamówień i ochrony danych.",
    price: `Od ${prices.project} netto`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Sześć dokumentów Interface Lab: oferta, powierzenie danych, wykonanie, raport tygodniowy, raport dostępności i instrukcja.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "Mają Państwo termin i trzy działy, które mogą wszystko wstrzymać.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Każdy arkusz to jedna podstrona tego serwisu. Najdłuższy, niebieski, odpowiada na pytania tych trzech działów.",
    items: [
      {
        office: "Zamówienia",
        question: "Kto jest wykonawcą?",
        href: "/procurement#supplier",
        answer: "Estońska spółka, ze stałą ceną na piśmie.",
      },
      {
        office: "Ochrona danych",
        question: "Dokąd trafiają dane?",
        href: "/procurement#data-protection",
        answer: "Do dostawców hostingu i systemu CMS, których wybieramy wspólnie z Państwem. Oferta podaje miejsce. Gdy korzystamy z AI, teksty trafiają do amerykańskiej firmy Anthropic.",
      },
      {
        office: "Dostępność",
        question: "Kto ją testuje?",
        href: "/procurement#accessibility",
        answer: "My, ręcznie i za pomocą narzędzia. Raport otrzymują Państwo.",
      },
    ],
    close: { label: "Strona dla zamawiających", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Trzy warianty, trzy ceny początkowe",
    items: [
      { name: "Strona projektu", price: prices.project, text: "Strona, którą Państwa zespół sam redaguje.", href: "/pricing#project-site" },
      { name: "Strona instytutu", price: prices.institute, text: "Dodatkowo identyfikacja wizualna i więcej języków.", href: "/pricing#institute-site" },
      { name: "Platforma", price: prices.platform, text: "Dodatkowo logowanie lub baza danych.", href: "/pricing#platform" },
    ],
    note: "Wszystkie ceny są cenami netto. Możemy dodać aplikację na Androida i iOS, wycenianą osobno.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Pięć etapów i Państwa udział w każdym z nich",
    steps: [
      { title: "Rozmowa", fromYou: "Termin uruchomienia i osoby, które akceptują", text: "30 minut, bezpłatnie." },
      { title: "Oferta", fromYou: "Jedna osoba, która decyduje", text: "stała cena, zakres i kryteria odbioru, na piśmie." },
      { title: "Projekt graficzny", fromYou: "Jeden zbiór uwag", text: "każdy typ podstrony, na telefon i komputer. Prosimy najpierw zebrać uwagi wszystkich partnerów." },
      { title: "Wykonanie", fromYou: "Teksty lub notatki oraz zdjęcia", text: "na niepublicznej stronie podglądu, z krótkim raportem co tydzień." },
      { title: "Uruchomienie", fromYou: "Końcowe sprawdzenie", text: "sprawdzają Państwo stronę według uzgodnionych kryteriów i dokonują odbioru. Przekazujemy kod, dostępy i instrukcję." },
    ],
    fold: "Co robimy na każdym etapie",
    note: "Każda oferta zawiera harmonogram. Zależy on od Państwa treści i akceptacji.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Cztery dokumenty, które Państwo zachowują",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Oferta", text: "Przed zamówieniem: stała cena i zakres" },
      { id: "weekly-report", title: "Raport tygodniowy", text: "Co tydzień: co zrobiono i co będzie dalej" },
      { id: "accessibility-report", title: "Raport dostępności", text: "Przy uruchomieniu, z otwartymi kwestiami" },
      { id: "instructions", title: "Instrukcja", text: "Przy uruchomieniu, aby prowadzić stronę bez nas" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "Po ostatniej płatności kod należy do Państwa. Hosting i domena są zarejestrowane na Państwa.",
    link: { label: "Co, jeśli Interface Lab zakończy działalność?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "Na kiedy strona ma być gotowa?",
    action: buttons.contact,
  },
};
