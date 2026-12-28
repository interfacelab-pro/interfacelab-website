import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Strona projektu „Horyzont Europa”: zasady i lista kontrolna",
    description: "Wymogi umowy o udzielenie dotacji dla strony projektu „Horyzont Europa”: symbol UE, oświadczenie o finansowaniu, klauzula i decyzje przed końcem projektu.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "Co musi zawierać strona projektu z programu „Horyzont Europa”?",
  shortAnswer: "Symbol UE z oświadczeniem o finansowaniu oraz klauzulę wyłączenia odpowiedzialności z art. 17.3 umowy o udzielenie dotacji. Nie ma ogólnej zasady, że każdy projekt potrzebuje własnej strony, ale może ją przewidywać Państwa plan prac. Wtedy jest ona obowiązkowa.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Czy strona projektu jest obowiązkowa?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Warto otworzyć załącznik 1 do umowy o udzielenie dotacji i wyszukać słowo „website”. Jeśli strona jest tam wymieniona jako rezultat do przekazania (deliverable), obowiązują Państwa zapisane tam termin i zakres." },
      ],
    },
    {
      id: "must-show",
      title: "Co musi być widoczne na stronie?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Zasady widoczności na stronie internetowej",
          head: ["Element", "Zasada"],
          rows: [
            ["Symbol UE", "Co najmniej tak samo widoczny jak inne logo. Nie wolno go zmieniać ani łączyć z innym logo."],
            ["Rozmiar", "Co najmniej 1 cm wysokości, według wytycznych dotyczących symbolu"],
            ["Oświadczenie o finansowaniu", "Obok symbolu, zapisane w całości"],
            ["Klauzula wyłączenia odpowiedzialności", "Tekst z art. 17.3 z nazwą organu przyznającego dotację"],
            ["Inne logo UE", "Wsparcie UE może pokazywać tylko symbol. Niektóre programy i wspólne przedsięwzięcia wymagają dodatkowo własnego logo."],
          ],
        },
        { type: "p", text: "Proponujemy stopkę każdej podstrony, ponieważ wiele osób nigdy nie widzi strony głównej. Naruszenie tych zasad może spowodować zmniejszenie dotacji." },
      ],
    },
    {
      id: "content",
      title: "Co powinno się na niej znaleźć?",
      body: [
        { type: "p", text: "Umowa o udzielenie dotacji wymaga informacji, które docierają do różnych grup odbiorców, także do ogółu społeczeństwa. Nie wymienia podstron. Na małej stronie zaplanowalibyśmy:" },
        {
          type: "list",
          items: [
            "Cel projektu prostym językiem, w trzech zdaniach",
            "Partnerzy, z linkami",
            "Wyniki i publikacje, z linkami do repozytorium",
            "Aktualności i wydarzenia",
            "Osoba kontaktowa, która odpowiada na wiadomości",
            "Numer umowy o udzielenie dotacji, symbol, oświadczenie i klauzula",
            "Nota prawna, polityka prywatności i, jeśli wymaga tego prawo, deklaracja dostępności",
          ],
        },
        { type: "p", text: "Publikowania wyników dotyczy osobna zasada: jeśli konsorcjum nie uzgodniło inaczej, należy powiadomić pozostałych partnerów co najmniej 15 dni wcześniej." },
        { type: "p", text: ["Wymogi dostępności zależą od tego, kto prowadzi stronę. Więcej: ", { label: "jakie przepisy obowiązują", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "Jak długo strona musi działać?",
      body: [
        { type: "p", text: "Przewodnik UE po umowie o udzielenie dotacji nie podaje ogólnej liczby lat. Stwierdza, że prowadzenie strony projektu może trwać także po jego zakończeniu, jeśli jest to wymagane. Należy sprawdzić załącznik 1 i warunki naboru." },
        { type: "p", text: "Trzy rzeczy warto ustalić, dopóki jest budżet: kto płaci za domenę, kto instaluje aktualizacje i kto może wyłączyć stronę. Prostą stronę można przekształcić w statyczne podstrony, które wymagają niewiele opieki." },
      ],
    },
    {
      id: "cost",
      title: "Czy można za nią zapłacić z dotacji?",
      body: [
        { type: "p", text: "Komunikacja jest częścią projektu, więc jej koszty mogą być kwalifikowalne na zwykłych warunkach. Strona jest zakupem lub podwykonawstwem, zależnie od opisu w załączniku 1. Przed zamówieniem warto zapytać biuro projektów." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Kwoty podaje poradnik ", { label: "Ile kosztuje strona projektu badawczego", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Wzór umowy o udzielenie dotacji „Horyzont Europa” v1.2, czerwiec 2026, art. 17 i załącznik 5 (po angielsku)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Komisja Europejska: wykorzystanie symbolu UE, wytyczne dla beneficjentów środków unijnych (PDF, po angielsku)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Komisja Europejska: komunikacja i zwiększanie widoczności UE (po angielsku)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Europejska Agencja Wykonawcza ds. Badań Naukowych: jak informować o finansowaniu UE (po angielsku)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Strona dla Państwa projektu",
    text: "Stałe ceny początkowe, przekazanie w cenie.",
    link: { label: "Oferta i ceny", href: "/pricing" },
  },
};
