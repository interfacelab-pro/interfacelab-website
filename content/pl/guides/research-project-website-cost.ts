import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "Ile kosztuje strona projektu badawczego?",
    description: "Opublikowane budżety od 700 € do 54 621 €, co wpływa na cenę, wyliczenie na trzy lata i koszty, o których często się zapomina.",
    path: "/guides/research-project-website-cost",
  },
  title: "Ile kosztuje strona projektu badawczego?",
  shortAnswer: `Opublikowane kwoty wynoszą od 700 € za gotową stronę do ponad 50 000 € za stronę z bazą danych. Strona projektu w Interface Lab kosztuje od ${prices.project} netto. W budżecie warto uwzględnić także lata po uruchomieniu: hosting i nasz mniejszy plan utrzymania to dodatkowo około 1300 € rocznie.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "Ile płacą inni?",
      body: [
        { type: "p", text: "Niewiele agencji publikuje ceny. W grudniu 2026 r. przeczytaliśmy strony jedenastu wykonawców, którzy pracują dla nauki i klientów publicznych w Europie. Tylko jeden podał kwoty na podstronie, którą czytaliśmy. Lepszym źródłem są zapytania ofertowe, ponieważ zamawiający publiczni często podają budżet." },
        {
          type: "table",
          caption: "Opublikowane ceny i budżety, 2025 i 2026",
          head: ["Co oferowano lub zamówiono", "Kwota"],
          rows: [
            ["Gotowa strona projektu od wyspecjalizowanego dostawcy", "700 € lub 1500 €, plus 15 € miesięcznie"],
            ["Nasza Strona projektu", `od ${prices.project} netto`],
            ["Przebudowa i rozbudowa trzech platform Drupal, OPERAS, Bruksela, 2026", "około 45 000 € netto"],
            ["Rozbudowa strony projektu w WordPressie o bazę danych, ZOE Institute, Kolonia, 2025", "54 621,85 € netto"],
          ],
        },
        { type: "p", text: "Za te kwoty kupuje się bardzo różne rzeczy, dlatego pokazują one rozpiętość, a nie średnią. Małe zamówienia bezpośrednie rzadko są publikowane. Nie znaleźliśmy o nich prawie żadnych publicznych informacji." },
      ],
    },
    {
      id: "drivers",
      title: "Co podnosi cenę?",
      body: [
        { type: "p", text: "Liczba podstron ma mniejsze znaczenie, niż się zwykle sądzi. Dwadzieścia podstron z publikacjami o wspólnym układzie powstaje szybko. Cztery podstrony o czterech układach już nie." },
        {
          type: "list",
          items: [
            "Typy podstron: każdy nowy układ trzeba zaprojektować, wykonać i przetestować.",
            "Języki: każdy oznacza dodatkową pracę w systemie CMS, menu i testach. Warto zapytać, czy cena obejmuje tłumaczenie.",
            "Identyfikacja wizualna: jeśli projekt nie ma logo, ktoś musi je zaprojektować i uzyskać zgodę konsorcjum.",
            "Funkcje: logowanie, bazy danych i przesyłanie zgłoszeń wymagają zabezpieczeń i późniejszego wsparcia.",
            "Stare treści: ręczne przeniesienie 300 aktualności może trwać dłużej niż budowa strony.",
            "Akceptacje: trzy rundy uwag od ośmiu partnerów to realne godziny pracy.",
          ],
        },
        { type: "p", text: "O ostatnim punkcie decydują Państwo sami. Warto wskazać jedną osobę, która zbiera uwagi i ma ostatnie słowo." },
      ],
    },
    {
      id: "three-years",
      title: "Ile to kosztuje przez trzy lata?",
      body: [
        { type: "p", text: "Za wykonanie płaci się raz. Aktualizacje i drobne zmiany powtarzają się co roku. Poniżej jedna strona i trzy sposoby opieki nad nią, według naszych cen." },
        {
          type: "table",
          caption: "Strona projektu przez trzy lata, netto, bez opłat za hosting, domenę i system CMS",
          head: ["Pozycja", "Care", "Pojedyncze zlecenia", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x €99 = €1,188; 16 x €85 = €1,360; 12 x €500 = €6,000. */
          rows: [
            ["Strona", "4500 €", "4500 €", "4500 €"],
            ["Pierwszy rok", "1188 €", "1360 €", "6000 €"],
            ["Drugi rok", "1188 €", "1360 €", "6000 €"],
            ["Trzeci rok", "1188 €", "1360 €", "6000 €"],
            ["Razem", "8064 €", "8580 €", "22 500 €"],
          ],
        },
        { type: "p", text: "Care obejmuje aktualizacje, kontrole i trzy godziny drobnych zmian w roku. Care Plus kosztuje od 500 € miesięcznie i obejmuje cztery godziny pracy w każdym miesiącu, dlatego pasuje do strony, która stale się zmienia. Kwoty dla pojedynczych zleceń zakładają 16 godzin rocznie po 85 €. Ta liczba jest przykładem. Przy pojedynczych zleceniach nikt w międzyczasie nie monitoruje strony, więc problemy musi zauważyć Państwa zespół." },
        { type: "p", text: "Standardowy hosting w Niemczech i domena kosztują około 105 € rocznie. System CMS ma własną cenę. Na przykład Sanity jest bezpłatne albo, przy czterech osobach redagujących w planie płatnym, kosztuje 720 USD rocznie." },
        { type: "p", text: "Każdego wykonawcę warto zapytać o koszt roczny. Oferta, która zawiera tylko wykonanie, jest niepełna." },
      ],
    },
    {
      id: "after-the-grant",
      title: "Jakie koszty pozostają po zakończeniu finansowania?",
      body: [
        { type: "p", text: "Hosting, domena, licencje i aktualizacje kosztują tak długo, jak długo strona działa. Warto wcześnie zapytać instytucję finansującą, czy pokrywa koszty po zakończeniu finansowania. Jeśli nie, trzeba ustalić, który partner je przejmie." },
        { type: "p", text: ["Niektóre instytucje stawiają taki warunek. ", { label: "Uniwersytet w Kassel (po niemiecku)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " dopuszcza strony tworzone przez zewnętrzne agencje tylko wyjątkowo, w uzasadnionych przypadkach. Hosting, utrzymanie i bezpieczeństwo muszą mieć wtedy finansowanie na cały czas działania strony."] },
        { type: "h3", text: "Koszty, których często brakuje w budżecie" },
        {
          type: "list",
          items: [
            "Zdjęcia, wideo i płatne czcionki",
            "Opłaty licencyjne za system CMS",
            "Niezależny audyt dostępności, jeśli wymaga go Państwa instytucja",
            "Filmy w języku migowym i teksty łatwe do czytania, jeśli są Państwo niemiecką instytucją federalną",
            "Własny czas pracy, przede wszystkim na zbieranie tekstów od partnerów",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Czy projekt z programu „Horyzont Europa” potrzebuje własnej strony?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Warto zadać jeszcze dwa pytania. Czy uczelnia lub instytut oferuje podstrony dla projektów? Czy partnerzy potrzebują neutralnego adresu, który nie należy do żadnego z nich? Jeśli wystarczy podstrona w istniejącym serwisie, pozwala to co roku oszczędzać pieniądze." },
        { type: "p", text: ["Co musi być widoczne na takiej stronie: ", { label: "zasady i lista kontrolna dla „Horyzontu Europa”", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Czy można zamówić bez przetargu?",
      body: [
        { type: "p", text: "Zależy to od tego, kim jest zamawiający i jakie prawo go obowiązuje. Zanim poproszą Państwo o oferty, warto zapytać dział zamówień. W Niemczech progi są różne:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "Jak uzasadnić cenę?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Warto wysłać krótki ", { label: "opis przedmiotu zamówienia", href: "/guides/website-specification" }, " do kilku wykonawców i poprosić każdego o te same pozycje: projekt graficzny, wykonanie, testy dostępności, szkolenie i przekazanie, koszty roczne oraz stawkę godzinową za zmiany."] },
        { type: "p", text: "Oferty należy zachować razem z krótkim uzasadnieniem wyboru wykonawcy. Jeśli któraś oferta jest dużo tańsza, przed porównaniem sum warto sprawdzić, czego w niej brakuje." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: ogłoszenie o zamówieniu, 2025 (PDF, po angielsku)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: zapytanie ofertowe, czerwiec 2026 (PDF, po angielsku)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Uniwersytet w Kassel: zasady dotyczące zewnętrznych stron internetowych (po niemiecku)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nasze własne ceny",
    text: "Trzy ceny początkowe i to, czego nie obejmują.",
    link: { label: "Oferta i ceny", href: "/pricing" },
  },
};
