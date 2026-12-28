import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Dostępność cyfrowa stron naukowych: jakie przepisy?",
    description: "Jak ustalić, czy przepisy obejmują projekt lub instytut, która wersja WCAG dziś obowiązuje i co musi publikować podmiot publiczny. UE i przykład Niemiec.",
    path: "/guides/website-accessibility-rules",
  },
  title: "Jakie przepisy o dostępności dotyczą stron projektów i instytutów?",
  shortAnswer: "Zależy to od tego, kto prowadzi stronę. Podmiot publiczny musi zapewnić jej dostępność. Normą odniesienia jest EN 301 549, która stosuje dziś WCAG 2.1 AA. W Niemczech, których przepisy krajowe tu opisujemy, prawo federalne lub prawo krajów związkowych dodaje obowiązki, takie jak deklaracja dostępności. Także w przypadku organizacji prywatnej dostępność może być warunkiem finansowania.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "Czy przepisy dotyczą naszego instytutu?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "W konsorcjum warto zapytać, który partner prowadzi stronę. Strona uczelni publicznej ma inny status niż strona prywatnego stowarzyszenia, nawet jeśli obie przedstawiają ten sam projekt." },
        {
          type: "table",
          caption: "Wstępna orientacja. Potwierdzić ją musi Państwa dział prawny.",
          head: ["Kto prowadzi stronę", "Prawdopodobny status"],
          rows: [
            ["Uczelnia publiczna, instytut federalny lub kraju związkowego", "Obowiązują przepisy dla sektora publicznego"],
            ["Instytut działający na podstawie prawa prywatnego, finansowany głównie przez państwo", "Może być objęty: należy sprawdzić finansowanie i kontrolę"],
            ["Prywatna fundacja lub stowarzyszenie", "Często nieobjęte: należy sprawdzić warunki dotacji"],
            ["Niezależna spółka spin-off", "Zwykle poza przepisami dla sektora publicznego"],
          ],
        },
        { type: "p", text: "W Niemczech instytucje federalne stosują prawo federalne, a instytucje krajów związkowych prawo swojego kraju związkowego. Każdy z 16 krajów związkowych ma własne przepisy, dlatego nie należy bez sprawdzenia kopiować tekstu innego instytutu." },
      ],
    },
    {
      id: "version",
      title: "Która wersja WCAG jest wymagana?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Nową stronę proponujemy już teraz budować zgodnie z WCAG 2.2 AA. Ta wersja dodaje kilka kryteriów, na przykład dotyczących rozmiaru klikanych elementów i powtarzania danych w formularzach. W umowie należy wskazać także wersję normy EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "Co musimy opublikować?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "Prawo krajów związkowych może się różnić w obu tych kwestiach. Filmy w języku migowym i teksty łatwe do czytania przygotowują wyspecjalizowane firmy, dlatego o oferty warto poprosić wcześnie." },
        { type: "h3", text: "Co powinno wynikać z deklaracji dostępności" },
        {
          type: "list",
          items: [
            "Której strony dotyczy i jaki standard zastosowano",
            "W jakim stopniu strona spełnia standard, a które części go nie spełniają",
            "Dlaczego te części nie są dostępne i gdzie znaleźć alternatywę",
            "Kiedy i kto testował stronę",
            "Jak zgłosić barierę i gdzie złożyć skargę, jeśli odpowiedź nie pomoże",
          ],
        },
        { type: "p", text: "Wykonawca może dostarczyć wyniki testów. Sama deklaracja należy do Państwa, ponieważ odpowiada za nią Państwa organizacja." },
      ],
    },
    {
      id: "order",
      title: "O co zapytać wykonawcę?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "Tak jest też taniej. Zmiana koloru o zbyt małym kontraście zajmuje na etapie szkicu minutę. Po uruchomieniu ta sama poprawka może dotyczyć każdej podstrony i materiałów drukowanych." },
        {
          type: "list",
          ordered: true,
          items: [
            "Według jakiego standardu, w jakiej wersji i na jakim poziomie budują Państwo strony?",
            "Które testy wykonują Państwo ręcznie, a które za pomocą narzędzia?",
            "Co będzie zawierał raport?",
            "Kto usuwa wady i na czyj koszt?",
          ],
        },
        { type: "p", text: "Narzędzia automatyczne znajdują tylko część problemów. Narzędzie wykryje, że obraz nie ma tekstu alternatywnego. Nie wykryje, że tekst jest błędny. Ze strony musi skorzystać człowiek, z klawiaturą i czytnikiem ekranu." },
      ],
    },
    {
      id: "daily-work",
      title: "Jak utrzymać dostępność strony?",
      body: [
        { type: "p", text: "Każdy nowy wpis może stworzyć barierę. Wielu barierom zapobiegają te nawyki:" },
        {
          type: "list",
          items: [
            "Teksty alternatywne do obrazów, które przekazują informacje, przede wszystkim do wykresów.",
            "Nagłówki użyte do budowy struktury i we właściwej kolejności.",
            "Teksty linków zrozumiałe bez kontekstu. „Raport roczny 2026” jest lepszy niż „tutaj”.",
            "Napisy do filmów.",
            "Wyniki publikowane najpierw jako strony internetowe. Plik PDF wymaga osobnej pracy nad dostępnością.",
          ],
        },
        { type: "p", text: "Szkolenie powinny przejść wszystkie osoby redagujące stronę. Należy je powtarzać, gdy zmienia się skład zespołu." },
      ],
    },
    {
      id: "eaa",
      title: "Czy ma tu znaczenie Europejski akt o dostępności?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Strona, która tylko informuje o badaniach, to inny przypadek niż sklep internetowy. Jeśli na Państwa stronie konsumenci kupują bilety, książki lub kursy, warto zapytać dział prawny także o te przepisy." },
      ],
    },
    {
      id: "checklist",
      title: "Lista kontrolna",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Wskazać organizację, która prowadzi stronę.",
            "Zapytać dział prawny na piśmie, czy przepisy ją obejmują i które.",
            "Wpisać standard, jego wersję i testy do opisu przedmiotu zamówienia.",
            "Zarezerwować środki na język migowy i teksty łatwe do czytania, jeśli są potrzebne.",
            "Ustalić, kto aktualizuje deklarację.",
          ],
        },
        { type: "p", text: [{ label: "Co wpisać do opisu przedmiotu zamówienia", href: "/guides/website-specification" }] },
        { type: "note", text: legalDisclaimer },
      ],
    },
  ],
  sources: [
    ...legal.wcagLegalVersion.sources,
    ...legal.wcagNext.sources,
    ...legal.whoIsCovered.sources,
    ...legal.ngoExclusion.sources,
    ...legal.signLanguage.sources,
    ...legal.bfsg.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Jak podchodzimy do dostępności",
    text: "Standard, testy, raport i ograniczenia, opisane dla osób odpowiedzialnych za dostępność.",
    link: { label: "Nasze odpowiedzi o dostępności", href: "/procurement#accessibility" },
  },
};
