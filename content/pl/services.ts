import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Projektowanie i utrzymanie stron dla nauki",
  description: "Co robimy dla projektów badawczych i instytutów: projekt i budowa stron, dostępność, utrzymanie, przeniesienie strony oraz aplikacje na Androida i iOS.",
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
    title: "Projekt graficzny",
    text: "Ośmiu partnerów przysyła osiem logotypów i folder z tekstami. Porządkujemy to, a potem projektujemy każdy typ podstrony.",
    receive: "strukturę strony i zaakceptowane projekty graficzne.",
    details: "Najpierw ustalamy, kto odwiedza stronę i czego na niej szuka. Projekty graficzne obejmują wersję na telefon i na komputer. Począwszy od wariantu Strona instytutu otrzymują Państwo także logo i księgę znaku.",
    need: "jedna osoba, która zbiera wszystkie uwagi i podejmuje decyzje.",
  },
  {
    id: "build",
    title: "Wykonanie",
    text: "Państwa zespół powinien móc opublikować aktualność bez pomocy programistów. Technologię i system CMS dobieramy do projektu.",
    receive: "stronę, jej kod, instrukcję i szkolenie.",
    details: "Jeśli chodzi o technologię, Next.js i Astro to dwie z kilku możliwości. Systemem CMS może być Sanity, inny produkt lub rozwiązanie zbudowane dla Państwa. System ma pola na aktualności, osoby, wydarzenia i publikacje. Układ pozostaje spójny także wtedy, gdy redaguje wiele osób.",
    need: "teksty lub notatki, zdjęcia i jedna z przyszłych osób redagujących, która wcześnie wypróbuje system.",
  },
  {
    id: "accessibility",
    title: "Dostępność",
    text: "Deklaracja dostępności wymaga faktów. Gotowe podstrony testujemy za pomocą klawiatury, czytnika ekranu i narzędzia automatycznego.",
    receive: "raport z datą, metodą i otwartymi kwestiami.",
    details: [
      "Fakty to informacje, co i kiedy sprawdzono i co pozostaje do zrobienia. Kontrast i strukturę sprawdzamy już wcześniej, na etapie projektu graficznego. ",
      { label: "Jak testujemy dostępność", href: "/procurement#accessibility" },
    ],
    need: "przepisy, które dotyczą Państwa organizacji, potwierdzone przez dział prawny.",
  },
  {
    id: "maintenance",
    title: "Utrzymanie",
    text: "Finansowanie się kończy, ale strona działa dalej. Instalujemy aktualizacje, monitorujemy stronę i wprowadzamy drobne zmiany.",
    receive: "plan utrzymania lub prace rozliczane godzinowo.",
    link: { label: "Ceny utrzymania", href: "/pricing#maintenance" },
    details: "Jeśli może się tym zająć Państwa dział IT, warto mu to powierzyć.",
    need: "nazwisko osoby, która po zakończeniu projektu odpowiada za stronę.",
  },
  {
    id: "migration",
    title: "Przeniesienie strony",
    text: "Nikt już nie wspiera starego systemu albo nikt nie zna hasła. Przenosimy uzgodnione podstrony i przekierowujemy ich dawne adresy.",
    limit: "W cenie wszystkich trzech wariantów.",
    receive: "spis podstron, przeniesione treści i przekierowania.",
    details: [
      "Spisujemy istniejące podstrony i uzgadniamy z Państwem, co zachować. Jeśli mają Państwo kontrolę nad starym adresem, linki do przeniesionych podstron prowadzą do nowych. Oferta określa, ile podstron przenosimy. ",
      { label: "Co obejmuje każdy wariant", href: "/pricing#included" },
    ],
    need: "dostęp do starej strony lub jej hostingu oraz decyzja, co można usunąć. Bez dostępu szukamy najpierw innego sposobu.",
  },
  {
    id: "apps",
    title: "Aplikacje",
    text: "Niektóre projekty potrzebują oprócz strony także aplikacji, na przykład do zbierania danych bez połączenia z siecią. Tworzymy ją na Androida i iOS.",
    limit: "Uzupełnienie strony, wyceniane osobno.",
    receive: "aplikację, jej kod i instrukcję.",
    link: { label: "Zapytanie o aplikację", href: "/contact?offer=app#form" },
    details: [
      "Często wystarcza dobra strona i wtedy mówimy to otwarcie. Aplikacja pomaga w pracy offline, przy korzystaniu z czujników lub przy regularnych zadaniach dla uczestników. Aplikacja i strona mogą korzystać z jednego systemu CMS. ",
      { label: "Co warto wiedzieć przed zamówieniem aplikacji", href: "/procurement#apps" },
    ],
    need: "opis tego, co ma umożliwiać aplikacja, oraz konta w Apple i Google założone na Państwa organizację.",
  },
];

export const services = {
  meta,
  title: "Co robimy dla projektów i instytutów",
  lead: "Po każdej usłudze coś u Państwa zostaje.",
  labels: { receive: "Otrzymują Państwo:", need: "Potrzebne od Państwa:", fold: "Szczegóły i Państwa udział" },
  items,
  closing: { title: "Ile to kosztuje", action: buttons.seePrices },
};
