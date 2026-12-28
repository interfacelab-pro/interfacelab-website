import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Opis przedmiotu zamówienia na stronę projektu badawczego",
    description: "Dziesięć punktów opisu przedmiotu zamówienia (w Niemczech: Leistungsbeschreibung) na stronę projektu badawczego, ze zdaniami do skopiowania i dostosowania.",
    path: "/guides/website-specification",
  },
  title: "Co wpisać do opisu przedmiotu zamówienia na stronę projektu",
  shortAnswer: "Przy małej stronie internetowej wystarczy od dwóch do czterech stron tekstu. Należy podać cel, typy podstron, stałe wymagania i to, co sprawdzą Państwo przed zapłatą. Rozwiązanie techniczne warto zostawić wykonawcy, chyba że narzuca je Państwa dział IT.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Po co opis przy małej stronie?",
      body: [
        { type: "p", text: "Bez opisu trzech wykonawców wyceni trzy różne strony. Cen nie da się porównać, a dział zamówień może zwrócić dokumenty." },
        { type: "p", text: "Niemieckie instytucje nazywają ten dokument Leistungsbeschreibung. Zdania w cudzysłowie poniżej są przykładami. Można je skopiować i zmienić to, co nie pasuje." },
      ],
    },
    {
      id: "purpose",
      title: "1. Cel i odbiorcy",
      body: [
        { type: "p", text: "Projekt należy opisać w dwóch zdaniach, a potem wymienić odbiorców według ważności. „Wszyscy zainteresowani naszymi badaniami” nie pomoże w projektowaniu." },
        { type: "note", text: "„Strona informuje szpitale o badaniu i daje partnerom miejsce do publikowania wyników. Główną grupą odbiorców jest personel kliniczny. Na drugim miejscu są media i instytucja finansująca”." },
      ],
    },
    {
      id: "content",
      title: "2. Typy podstron i treści",
      body: [
        { type: "p", text: "Należy wymienić typy podstron, na przykład strona główna, aktualność, wydarzenie, osoba, publikacja i zwykły tekst. Warto dodać, ilu wpisów spodziewają się Państwo w pierwszym roku, kto dostarcza teksty i zdjęcia oraz w jakich językach." },
        { type: "note", text: "„Strona jest w języku angielskim i niemieckim. Zamawiający dostarcza wszystkie teksty w obu językach. Wykonawca wprowadza pierwsze 20 podstron”." },
      ],
    },
    {
      id: "editing",
      title: "3. Redagowanie",
      body: [
        { type: "p", text: "Należy podać, ile osób będzie redagować, jak często i co muszą móc zmieniać. Jeśli dział IT obsługuje tylko jeden system, trzeba go tu wskazać. Taki wymóg może wykluczyć wielu wykonawców, dlatego warto sprawdzić, czy naprawdę obowiązuje." },
      ],
    },
    {
      id: "data",
      title: "4. Hosting i dane osobowe",
      body: [
        { type: "p", text: "Przed napisaniem tej części warto porozmawiać z inspektorem ochrony danych. Trzeba ustalić, gdzie wolno przechowywać dane i które usługi zewnętrzne są dozwolone." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "„Hosting strony znajduje się w UE. Przed wyrażeniem zgody przez użytkownika strona nie ładuje czcionek, skryptów, map ani filmów od podmiotów trzecich. Oferta wymienia każdego dostawcę, który przetwarza dane osobowe, wraz z lokalizacją”." },
      ],
    },
    {
      id: "accessibility",
      title: "5. Dostępność",
      body: [
        { type: "p", text: "Należy wskazać standard, poziom i test. Zdania „Strona musi być dostępna” nikt nie potrafi sprawdzić." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Trzeba też określić, kto testuje. Test wykonawcy i audyt podmiotu trzeciego różnią się ceną i wagą. Więcej na ten temat: ", { label: "jakie przepisy o dostępności dotyczą stron projektów i instytutów", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "„Strona spełnia wymagania dla stron internetowych normy EN 301 549 v3.2.1 oraz WCAG 2.2, poziom AA. Wykonawca testuje za pomocą klawiatury, czytnika ekranu i narzędzia automatycznego oraz dostarcza raport z datą i otwartymi kwestiami”." },
      ],
    },
    {
      id: "funder",
      title: "6. Wymagania instytucji finansującej",
      body: [
        { type: "p", text: "Dokładny tekst i zasady dotyczące logo należy skopiować z umowy o udzielenie dotacji. Partnerzy często pamiętają starszą wersję." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Terminy",
      body: [
        { type: "p", text: "Należy podać dzień, w którym strona musi działać, i powód. Potem liczy się wstecz. W planie trzeba uwzględnić także własne akceptacje, ponieważ mogą trwać dłużej niż projekt graficzny." },
        { type: "note", text: "„Strona musi działać 30 czerwca, ponieważ przypada wtedy termin raportu dla instytucji finansującej. Zamawiający zgłasza uwagi do projektów w ciągu dziesięciu dni roboczych”." },
      ],
    },
    {
      id: "acceptance",
      title: "8. Odbiór i płatność",
      body: [
        { type: "p", text: "Warto zapisać, co sprawdzą Państwo przed odbiorem. Chroni to obie strony przed sporem o gust na końcu. Na przykład:" },
        {
          type: "list",
          items: [
            "Wszystkie uzgodnione typy podstron działają na telefonie i komputerze.",
            "Dwie osoby z Państwa zespołu samodzielnie opublikowały podstronę.",
            "Raport dostępności jest dostarczony, a otwarte kwestie są uzgodnione.",
            "Przed wyrażeniem zgody strona nie łączy się z serwerami podmiotów trzecich.",
          ],
        },
        { type: "p", text: "Każdą płatność warto powiązać z odebranym etapem prac." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Kto zapewnia hosting po zakończeniu projektu?",
      body: [
        { type: "p", text: "Warto ustalić to teraz i zapisać. Należy określić, jak długo strona musi działać i kto za nią odpowiada, gdy zespół projektu już nie istnieje. O hosting i utrzymanie warto poprosić jako osobną cenę roczną." },
        { type: "note", text: "„Strona działa przez pięć lat po zakończeniu projektu. Oferta podaje roczny koszt hostingu, aktualizacji i kopii zapasowych”." },
      ],
    },
    {
      id: "handover",
      title: "10. Prawa i przekazanie",
      body: [
        { type: "p", text: "Należy wymienić, co chcą Państwo otrzymać: kod źródłowy, pliki projektu graficznego, dostęp do wszystkich kont i pisemną instrukcję. Domena i hosting powinny być od pierwszego dnia zarejestrowane na Państwa organizację." },
        { type: "note", text: "„Z chwilą ostatniej płatności zamawiający otrzymuje wszystkie prawa do kodu i projektu graficznego wykonanych w ramach tego zamówienia. Inny wykonawca musi móc kontynuować prace na podstawie dostarczonych dokumentów”." },
      ],
    },
    {
      id: "compare",
      title: "Jak porównać oferty?",
      body: [
        { type: "p", text: ["Kryteria należy ustalić, zanim wpłyną oferty. Dwa opublikowane zapytania pokazują, jak robią to zamawiający w projektach. ", { label: "ZOE Institute (PDF, po angielsku)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " przyjął następujące wagi: 40% cena, 30% doświadczenie i przygotowanie techniczne oraz po 10% doświadczenie w projektach publicznych lub unijnych, język i włączający projekt graficzny bez barier. ", { label: "OPERAS (PDF, po angielsku)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " przyznał 30 punktów za cenę i po 14 za dostępność, projekt graficzny i plan realizacji."] },
        { type: "p", text: ["Przy małym zamówieniu może wystarczyć tabela z ceną, brakującymi pozycjami i otwartymi pytaniami. Dział zamówień wie, jakiej formy potrzebuje. O samym budżecie: ", { label: "ile kosztuje strona projektu badawczego", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: ogłoszenie o zamówieniu, 2025 (PDF, po angielsku)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: zapytanie ofertowe, czerwiec 2026 (PDF, po angielsku)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nasze odpowiedzi na te punkty",
    text: "Hosting, dane osobowe, dostępność i przekazanie w Interface Lab, na jednej stronie.",
    link: { label: "Zamówienia i ochrona danych", href: "/procurement" },
  },
};
