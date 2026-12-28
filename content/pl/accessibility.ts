import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Deklaracja dostępności",
  description: "Według jakiego standardu powstała strona interfacelab.pro, jak ją testujemy, jakie są wyniki i znane braki oraz jak zgłosić barierę.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Standard",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Ta deklaracja dotyczy strony internetowej ${company.domain}. Publikujemy ją dobrowolnie.` },
    ],
  },
  {
    id: "test",
    title: "Jak testujemy",
    body: [
      { type: "p", text: "Nasz test jest samooceną przeprowadzoną z pomocą narzędzi AI. Obejmuje wszystkie podstrony wersji angielskiej:" },
      {
        type: "list",
        items: [
          "obsługa wyłącznie za pomocą klawiatury",
          "kolejność czytania i nazwy elementów sterujących, odczytane z drzewa dostępności przeglądarki",
          "powiększenie do 200% i 400% oraz większe odstępy w tekście",
          "kontrast tekstu, pól i fokusu",
          "ustawienie ograniczonego ruchu",
          "narzędzie automatyczne",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Wyniki i znane braki",
    body: [
      { type: "p", text: "25 grudnia 2026 r. przetestowaliśmy wszystkie podstrony wersji angielskiej w przeglądarce Google Chrome, na wersji podglądowej przed uruchomieniem, według WCAG 2.2, poziomy A i AA. Test wykazał jedną niezgodność, którą usunęliśmy: niemieckie terminy nie były oznaczone jako niemieckie. Narzędzie automatyczne, axe-core 4.10.3, nie zgłosiło błędów." },
      { type: "p", text: "Potem zmienił się projekt graficzny. 26 grudnia 2026 r. powtórzyliśmy na wszystkich podstronach wersji angielskiej, w tej samej przeglądarce, następujące sprawdzenia: narzędzie automatyczne, obsługa klawiaturą, kontrast, powiększenie, większy tekst i odstępy w tekście. Później tego samego dnia sprawdziliśmy stronę ponownie i poprawiliśmy cztery punkty: komunikat o błędzie w formularzu kontaktowym, który nie zawsze był odczytywany, dwa kolejne obcojęzyczne terminy bez oznaczenia, nazwy kolumn odczytywane dwukrotnie w tabelach na telefonach oraz podpis trudny do odczytania w trybie wysokiego kontrastu." },
      { type: "p", text: "Otwarte pozostają te kwestie:" },
      {
        type: "list",
        items: [
          "Nie testowaliśmy jeszcze strony z prawdziwym czytnikiem ekranu, a w testach nie brała udziału żadna osoba z niepełnosprawnością.",
          "Nie testowaliśmy jeszcze strony w przeglądarkach Safari i Firefox ani na prawdziwych telefonach.",
          ...(project ? [project.texts.picturesNote] : []),
          "Formularz kontaktowy wymaga programu pocztowego. Bez niego można skopiować adres e-mail i swój tekst. Przyciski kopiowania wymagają JavaScriptu, ale adres jest zawsze widoczny na stronie.",
        ],
      },
      { type: "p", text: "Taki test nie wykryje każdej bariery, dlatego nie twierdzimy, że ta strona w pełni spełnia standard." },
    ],
  },
  {
    id: "report",
    title: "Zgłoszenie problemu",
    body: [
      { type: "p", text: ["Prosimy pisać na adres ", links.email, " i podać, o którą podstronę chodzi, co chcieli Państwo zrobić oraz jakiej przeglądarki lub technologii wspomagającej Państwo używają. Odpowiemy, co możemy poprawić, a jeśli treść jest potrzebna wcześniej, prześlemy ją w innej formie."] },
      { type: "p", text: "Formularz kontaktowy otwiera program pocztowy. Jeśli to u Państwa nie działa, prosimy użyć bezpośrednio adresu e-mail." },
    ],
  },
  {
    id: "company",
    title: "Kto publikuje tę stronę",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Deklaracja dostępności",
  lead: "Jeśli coś tu u Państwa nie działa, chcemy o tym wiedzieć.",
  updated: "2026-12-26",
  sections,
};
