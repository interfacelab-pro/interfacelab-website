import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Polityka prywatności",
  description: "Bez plików cookie i bez analityki. Jakie dane przetwarzają dostawcy hostingu i poczty, na jakiej podstawie prawnej i jakie są Państwa prawa.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "W skrócie",
    body: [
      {
        type: "list",
        items: [
          "Ta strona nie używa plików cookie i niczego nie zapisuje na Państwa urządzeniu.",
          "Nie korzysta z narzędzi analitycznych i niczego nie ładuje ze stron innych firm.",
          "Dostawca hostingu przetwarza Państwa adres IP, ponieważ bez niego nie może dostarczyć strony.",
          "Jeśli Państwo do nas napiszą, wykorzystamy przesłane dane, aby odpowiedzieć.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Kto jest administratorem danych",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, reprezentacja: ${company.representative}. E-mail: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Gdy odwiedzają Państwo tę stronę",
    body: [
      { type: "p", text: "Przeglądarka wysyła do serwera dane techniczne: adres IP, datę i godzinę, żądaną podstronę oraz rodzaj przeglądarki i systemu operacyjnego. Dostawca hostingu potrzebuje tych danych, aby dostarczyć stronę i wykrywać ataki." },
      { type: "p", text: "Podstawą prawną jest nasz prawnie uzasadniony interes, którym jest działająca i bezpieczna strona, art. 6 ust. 1 lit. f) RODO." },
      { type: "p", text: ["Hosting tej strony zapewnia Cloudflare, Inc., 101 Townsend St., San Francisco, USA. Cloudflare dostarcza każdą podstronę z jednego ze swoich centrów danych, zwykle położonego blisko Państwa. Państwa dane mogą więc być przetwarzane poza Europejskim Obszarem Gospodarczym, także w USA. Umowa powierzenia przetwarzania danych jest częścią warunków Cloudflare. Przy przekazywaniu danych do USA firma opiera się na Ramach ochrony danych UE–USA, a jeśli nie mają one zastosowania, na standardowych klauzulach umownych UE. ", { label: "Umowa powierzenia Cloudflare (po angielsku)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "Nie prowadzimy własnych dzienników serwera. Cloudflare pokazuje nam dane zbiorcze, takie jak liczba żądań i kraje, z których pochodzą." },
    ],
  },
  {
    id: "form",
    title: "Gdy korzystają Państwo z formularza",
    body: [
      { type: "p", text: "Formularz kontaktowy działa tylko w Państwa przeglądarce. Wstawia wpisane dane do e-maila i otwiera program pocztowy. Nie otrzymujemy niczego, dopóki sami Państwo nie wyślą tego e-maila." },
    ],
  },
  {
    id: "email",
    title: "Gdy wysyłają nam Państwo e-mail",
    body: [
      { type: "p", text: "Przetwarzamy Państwa adres, imię i nazwisko oraz wiadomość, aby odpowiedzieć i, na życzenie, przygotować ofertę. Nasz dostawca poczty przetwarza te wiadomości w naszym imieniu." },
      { type: "p", text: ["Naszym dostawcą poczty jest Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Cypr. Umowa powierzenia przetwarzania danych jest częścią jego warunków. Hostinger korzysta przy świadczeniu usług z innych firm. Jeśli dane opuszczają Europejski Obszar Gospodarczy, umowa przewiduje stosowanie standardowych klauzul umownych UE. ", { label: "Umowa powierzenia Hostinger (po angielsku)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "Podstawą prawną jest art. 6 ust. 1 lit. b) RODO, jeśli wiadomość dotyczy umowy lub oferty. W pozostałych przypadkach jest nią nasz prawnie uzasadniony interes, którym jest udzielenie Państwu odpowiedzi, art. 6 ust. 1 lit. f) RODO." },
      { type: "p", text: "Zapytania usuwamy, gdy sprawa jest zakończona i żadne przepisy nie nakazują ich przechowywania. Umowy i faktury przechowujemy przez okresy określone w przepisach." },
    ],
  },
  {
    id: "links",
    title: "Linki do innych stron",
    body: [
      { type: "p", text: "Inne strony otrzymują dane dopiero wtedy, gdy przejdą Państwo do nich przez link. Obowiązują wtedy ich własne zasady ochrony danych." },
    ],
  },
  {
    id: "rights",
    title: "Państwa prawa",
    body: [
      { type: "p", text: "Mogą Państwo zażądać od nas dostępu do swoich danych, ich sprostowania lub usunięcia, ograniczenia przetwarzania oraz kopii w powszechnie używanym formacie. Mogą Państwo wnieść sprzeciw wobec przetwarzania, które opiera się na naszym prawnie uzasadnionym interesie. Wystarczy e-mail." },
      { type: "p", text: ["Mogą Państwo także wnieść skargę do organu nadzorczego, na przykład w miejscu swojego zamieszkania. W Estonii jest to ", { label: "Inspekcja Ochrony Danych (Andmekaitse Inspektsioon, po angielsku)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "Nie muszą Państwo podawać nam żadnych danych, ale bez adresu zwrotnego nie możemy odpowiedzieć. Nie podejmujemy wobec Państwa zautomatyzowanych decyzji." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Polityka prywatności",
  lead: "Co dzieje się z Państwa danymi, gdy czytają Państwo tę stronę lub do nas piszą.",
  updated: "2026-12-28",
  languageChoice: "Gdy otwierają Państwo stronę główną, serwer wybiera język na podstawie ustawień przeglądarki i kraju. Nie zapisuje tych danych.",
  sections,
};
