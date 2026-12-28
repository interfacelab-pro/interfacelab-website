import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Ceny stron dla projektów badawczych: od 4500 €",
  description: "Strona projektu od 4500 €, Strona instytutu od 7500 €, Platforma od 12 000 €, ceny netto. Co obejmuje cena, co kosztuje dodatkowo i kiedy się płaci.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Języki", project: "Jeden", institute: "Więcej niż jeden", platform: "Więcej niż jeden" },
  { label: "Identyfikacja wizualna", project: "Z Państwa logo", institute: "Logo i księga znaku", platform: "Rozszerzona księga znaku i szablony" },
  { label: "Wyszukiwarki", project: "Zakres podstawowy", institute: "Zakres rozszerzony", platform: "Zakres rozszerzony" },
  { label: "Logowanie, baza danych lub inne systemy", project: "Poza zakresem", institute: "Poza zakresem", platform: "Według ustaleń" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "Ile kosztuje strona projektu?",
    answer: [
      { type: "p", text: `Strona projektu w Interface Lab kosztuje od ${prices.project} netto. Pisemna oferta ustala stałą cenę za uzgodniony zakres. Każdą późniejszą zmianę wyceniamy, zanim zaczniemy nad nią pracować.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Dlaczego nie strona za 700 €?",
    answer: [
      { type: "p", text: "Jeśli gotowy szablon pasuje do Państwa treści, warto go wybrać. Niska cena oznacza zwykle gotowy układ, który wypełniają Państwo sami." },
      { type: "p", text: "Nasza cena obejmuje projekt graficzny przygotowany dla Państwa projektu, ręczne testy dostępności z raportem, szkolenie dla osób redagujących i pisemne przekazanie. Warto sprawdzić, czy tańsza oferta wymienia te cztery punkty." },
    ],
  },
  {
    id: "university-system",
    question: "Dlaczego nie system naszej uczelni?",
    answer: [
      { type: "p", text: "Warto z niego skorzystać, jeśli spełnia Państwa potrzeby. Kosztuje mniej i opiekuje się nim Państwa dział IT." },
      { type: "p", text: "Osobna strona ma sens, gdy kilku partnerów potrzebuje neutralnego adresu, gdy w systemie brakuje potrzebnej funkcji lub gdy strona ma działać dłużej, niż trwa udział jednego z partnerów. Niektóre uczelnie dopuszczają zewnętrzne strony tylko wyjątkowo, dlatego najpierw warto o to zapytać." },
    ],
  },
  {
    id: "yearly-cost",
    question: "Jakie są koszty roczne?",
    answer: [
      { type: "p", text: "Hosting, domena, system CMS i utrzymanie. Przykład dla wariantu Strona projektu lub Strona instytutu z systemem Sanity:" },
      {
        type: "table",
        caption: "Roczne koszty bieżące, netto, według cen dostawców z grudnia 2026 r.",
        head: ["Pozycja", "Rocznie"],
        rows: [
          ["Standardowy hosting w Niemczech i domena", "około 105 €"],
          ["System CMS: Sanity, plan bezpłatny", "0 USD"],
          ["System CMS: Sanity, plan płatny, cztery osoby redagujące", "720 USD"],
          ["Utrzymanie, Care", prices.careYear],
          ["Utrzymanie, Care Plus", `od ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "W bezpłatnym planie Sanity każda osoba redagująca ma uprawnienia administratora, dlatego większym zespołom proponujemy plan płatny. Inne systemy i inni dostawcy hostingu mają inne ceny. Oferta podaje koszty dla Państwa strony." },
      { type: "p", text: ["Nasz poradnik zawiera wyliczenie na trzy lata: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Projektowanie i tworzenie stron internetowych dla projektów badawczych i instytutów",
  title: "Oferta i ceny",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Strona projektu",
        price: prices.project,
        text: "Dla projektu z dofinansowaniem, z aktualnościami, wydarzeniami i wynikami.",
        limit: "Jeden język. Państwa obecne logo.",
        action: { label: "Zapytanie o Stronę projektu", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Strona instytutu",
        price: prices.institute,
        text: "Dla instytutu, programu lub fundacji, które potrzebują identyfikacji wizualnej i więcej języków.",
        limit: "Z logo i księgą znaku.",
        action: { label: "Zapytanie o Stronę instytutu", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Platforma",
        price: prices.platform,
        text: "Użytkownicy logują się, przeszukują dane lub coś przesyłają.",
        limit: "Wycena po rozmowie o zakresie.",
        action: { label: "Zapytanie o Platformę", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "W każdym wariancie",
    items: [
      "Projekt graficzny na telefon i komputer",
      "System CMS skonfigurowany dla Państwa zespołu",
      "Redakcja, tłumaczenie i korekta tekstów",
      "Przeniesienie treści ze starej strony",
      "Wykonanie zgodnie z WCAG 2.2 AA",
      "Nasz własny audyt dostępności z raportem",
      "Dostosowanie istniejących plików PDF do wymogów dostępności",
      "Formularz kontaktowy do Państwa skrzynki",
      "Domyślnie bez śledzenia",
      "Jedna stała osoba kontaktowa",
      "Szkolenie, kod, dostępy i pisemna instrukcja",
      "Bezpłatne usuwanie wad przez co najmniej 30 dni",
    ],
    note: "Używamy AI, aby pracować szybciej. Nasz zespół nadaje kierunek i sprawdza każdy tekst, a Państwo go zatwierdzają. Oferta określa języki, liczbę podstron, które piszemy i przenosimy, oraz liczbę plików PDF, nad którymi pracujemy.",
  },

  exclusions: {
    id: "exclusions",
    title: "Czego cena nie obejmuje",
    items: [
      "Zdjęcia, wideo, płatne obrazy i czcionki",
      "Niemiecki język migowy i teksty łatwe do czytania",
      "Opłaty za hosting, domenę i licencje",
      "Teksty prawne i doradztwo prawne",
      "Aplikacje na Androida i iOS",
    ],
    note: "Coś z tego jest potrzebne? Wycenimy to osobno albo powiemy, do jakich specjalistów się zwrócić.",
  },

  compare: {
    id: "compare",
    title: "Czym się różnią",
    caption: "Różnice między wariantami Strona projektu, Strona instytutu i Platforma",
    feature: "Cecha",
    columns: {
      project: { name: "Strona projektu", price: `od ${prices.project}` },
      institute: { name: "Strona instytutu", price: `od ${prices.institute}` },
      platform: { name: "Platforma", price: `od ${prices.platform}` },
    },
    rows: compareRows,
    note: "Oferta określa liczbę typów podstron i języków.",
  },

  payment: {
    id: "payment",
    title: "Kiedy Państwo płacą",
    plans: [
      {
        title: "Podmioty publiczne i projekty finansowane z dotacji",
        steps: [
          { share: "40%", when: "Odbiór projektu graficznego" },
          { share: "40%", when: "Odbiór wykonania" },
          { share: "20%", when: "Po uruchomieniu" },
        ],
      },
      {
        title: "Organizacje prywatne",
        steps: [
          { share: "30%", when: "Przy zamówieniu" },
          { share: "40%", when: "Akceptacja projektu graficznego" },
          { share: "30%", when: "Przy uruchomieniu" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Płatność, wady i rezygnacja", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Opcjonalne utrzymanie",
    /** Name in the structured data. */
    name: "Utrzymanie",
    plans: maintenancePlans,
    nights: "W nocy i w weekendy nie świadczymy usług.",
    /** {plan} becomes the name of the plan. */
    planFold: "Co obejmuje {plan}",
    unusedHours: "Niewykorzystane godziny",
    fold: "Godziny pracy, prace dodatkowe i brak planu",
    details: [
      `${officeHours} Czasy podane w obu planach to czas odpowiedzi i rozpoczęcia prac, a nie czas usunięcia usterki.`,
      "Zmiany poza uzgodnionym zakresem lub ponad liczbę godzin w planie najpierw uzgadniamy na piśmie. Otrzymują Państwo zestawienie godzin.",
      "Za hosting, domenę i ewentualny system CMS płacą Państwo bezpośrednio dostawcy.",
      "W projekcie z dofinansowaniem plan Care może trwać do końca projektu, maksymalnie 36 miesięcy. Należy sprawdzić, czy instytucja finansująca dopuszcza płatność z góry.",
      "Bez planu aktualizacje może instalować Państwa dział IT według naszej instrukcji. Można też zamawiać je pojedynczo, według stawki godzinowej.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Prace dodatkowe",
    price: prices.hourly,
    unit: "za godzinę",
  },

  technicalReview: {
    id: "technical-review",
    title: "Przegląd techniczny",
    price: prices.review,
    text: "Sprawdzamy szybkość, użyteczność, dostępność i technologię Państwa strony. Otrzymują Państwo pisemną, uporządkowaną listę zmian.",
    limits: ["Odliczamy tę kwotę, jeśli w ciągu 90 dni zamówią Państwo u nas stronę.", "Przegląd nie zastępuje niezależnego audytu."],
    action: { label: "Zapytanie o przegląd", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Pozostałe pytania", items: questions },

  closing: {
    title: "Jaki termin zapisano w planie prac?",
    action: links.contact,
    secondary: links.procurement,
  },
};
