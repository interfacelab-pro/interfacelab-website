import type { Link } from "../en/types";

export const company = {
  brand: "Interface Lab",
  legalName: "InterfaceLab OÜ",
  legalForm: "OÜ (osaühing), estońska spółka z ograniczoną odpowiedzialnością",
  registerNumber: "17448288",
  registerName: "Estoński rejestr handlowy",
  registeredOn: "2 marca 2026 r.",
  street: "Tartu mnt 67/1-13b",
  city: "10115 Tallinn",
  country: "Estonia",
  representative: "Faisal Qayyum",
  representativeRole: "Członek zarządu",
  email: "contact@interfacelab.pro",
  domain: "interfacelab.pro",
};

/** Single source for every price on the site. All net of VAT. */
export const prices = {
  project: "4500 €",
  institute: "7500 €",
  platform: "12 000 €",
  review: "290 €",
  hourly: "85 €",
  careMonth: "99 €",
  careYear: "1188 €",
  carePlusMonth: "500 €",
  carePlusYear: "6000 €",
  vatNote: "Wszystkie ceny są cenami netto. VAT doliczamy, jeśli ma zastosowanie.",
};

/**
 * Maintenance plans, smaller one first. Used by /pricing and /procurement.
 * Both plans have the same fields, and `terms` has the same labels in the same order.
 * /pricing shows `changes` and the term in the open and folds the rest.
 * /procurement prints `terms` as a table.
 */
export const maintenancePlans = [
  {
    id: "care",
    name: "Care",
    prefix: "",
    price: prices.careMonth,
    unit: "miesięcznie",
    perYear: `${prices.careYear} rocznie, faktura z góry za cały rok`,
    text: "Dla ukończonej strony.",
    changes: "3 godziny drobnych zmian w roku",
    includes: [
      "Cztery zaplanowane rundy aktualizacji w roku, każda z testem najważniejszych podstron",
      "Krytyczne poprawki bezpieczeństwa, które dotyczą Państwa strony",
      "Automatyczne sprawdzanie, czy strona działa",
      "Comiesięczny eksport treści i jeden test ich odtworzenia w roku",
      "Krótki pisemny raport co roku",
    ],
    terms: [
      { label: "Drobne zmiany", value: "3 godziny w roku" },
      { label: "Odpowiedź na zgłoszenia", value: "W ciągu 2 dni roboczych" },
      { label: "Strona nie działa", value: "Zaczynamy prace w ciągu 1 dnia roboczego" },
      { label: "Okres umowy", value: "12 miesięcy, bez automatycznego przedłużenia" },
      { label: "Wypowiedzenie", value: "Niepotrzebne, umowa kończy się w ustalonym dniu" },
    ],
    unusedHours: "",
  },
  {
    id: "care-plus",
    name: "Care Plus",
    prefix: "Od",
    price: prices.carePlusMonth,
    unit: "miesięcznie",
    perYear: `Od ${prices.carePlusYear} rocznie`,
    text: "Dla strony, która zmienia się co miesiąc.",
    changes: "4 godziny drobnych zmian w miesiącu",
    includes: [
      "Wszystko, co obejmuje Care, z aktualizacjami co miesiąc",
      "Pomoc przy treściach i małych nowych funkcjach w ramach miesięcznych godzin",
      "Przejście na nowe główne wersje oprogramowania w ramach miesięcznych godzin",
      "Wyrywkowa kontrola dostępności co kwartał",
      "Krótki raport co miesiąc, stała osoba kontaktowa i wskazane zastępstwo",
    ],
    terms: [
      { label: "Drobne zmiany", value: "4 godziny w miesiącu, niewykorzystane są ważne do końca kwartału" },
      { label: "Odpowiedź na zgłoszenia", value: "W ciągu 1 dnia roboczego" },
      { label: "Strona nie działa", value: "Zaczynamy prace tego samego dnia roboczego przy zgłoszeniu przed 12:00, w innym razie następnego" },
      { label: "Okres umowy", value: "Co najmniej 3 miesiące, potem z miesiąca na miesiąc" },
      { label: "Wypowiedzenie", value: "1 miesiąc, ze skutkiem na koniec miesiąca" },
    ],
    /** Part of "Small changes" in `terms`; /pricing folds it as a line of its own. */
    unusedHours: "Ważne do końca kwartału",
  },
];

export const officeHours =
  "Pracujemy od poniedziałku do piątku, od 9:00 do 17:00 czasu środkowoeuropejskiego, z wyjątkiem estońskich świąt państwowych i dni wolnych, które zapowiadamy z wyprzedzeniem.";

export const maintenanceHours = `${officeHours} Podane wyżej czasy to czas odpowiedzi i rozpoczęcia prac, a nie czas usunięcia usterki. W nocy i w weekendy nie świadczymy usług.`;

export const links = {
  home: { label: "Strona główna", href: "/" },
  pricing: { label: "Oferta i ceny", href: "/pricing" },
  services: { label: "Usługi", href: "/services" },
  procurement: { label: "Dla zamawiających", href: "/procurement" },
  /** "Work" again, once the page shows a project. */
  work: { label: "Jak pracujemy", href: "/work" },
  about: { label: "O nas", href: "/about" },
  contact: { label: "Kontakt", href: "/contact" },
  guides: { label: "Poradniki", href: "/guides" },
  legalNotice: { label: "Nota prawna", href: "/legal-notice" },
  privacy: { label: "Polityka prywatności", href: "/privacy" },
  accessibility: { label: "Dostępność", href: "/accessibility" },
  email: { label: company.email, href: `mailto:${company.email}` },
} satisfies Record<string, Link>;

export const nav = {
  label: "Menu główne",
  items: [links.pricing, links.services, links.procurement, links.work, links.about],
  action: links.contact,
  homeLabel: "Interface Lab, strona główna",
  menu: "Menu",
};

export const footer = {
  groups: [
    {
      title: "Strony",
      links: [links.pricing, links.services, links.procurement, links.work, links.about, links.guides, links.contact],
    },
    { title: "Informacje prawne", links: [links.legalNotice, links.privacy, links.accessibility] },
  ],
  email: links.email,
  companyLine: `${company.brand} to ${company.legalName}, estoński rejestr handlowy, nr ${company.registerNumber}.`,
  address: `${company.street}, ${company.city}, ${company.country}`,
  trackingLine: "Ta strona nie używa plików cookie ani narzędzi analitycznych.",
};

export const buttons = {
  seePrices: { label: "Oferta i ceny", href: "/pricing" },
  procurement: { label: "Zamówienia i ochrona danych", href: "/procurement" },
  contact: { label: "Kontakt", href: "/contact" },
  costGuide: { label: "Ile kosztuje strona projektu badawczego", href: "/guides/research-project-website-cost" },
  print: "Drukuj lub zapisz jako PDF",
  emailPage: "Wyślij stronę e-mailem",
  copyLink: "Kopiuj link",
  linkCopied: "Link skopiowany",
  copyAddress: "Kopiuj adres",
  addressCopied: "Adres skopiowany",
  copyMessage: "Kopiuj wiadomość",
  messageCopied: "Wiadomość skopiowana",
  copyFallback: "Aby skopiować, proszę nacisnąć Ctrl+C lub Cmd+C",
  linkToAnswer: "Link do tej odpowiedzi",
  openAll: "Rozwiń wszystkie odpowiedzi",
  closeAll: "Zwiń wszystkie odpowiedzi",
  fullAnswer: "Pełna odpowiedź",
};

export const ui = {
  skipLink: "Przejdź do treści",
  contents: "Spis treści",
  updated: "Aktualizacja:",
  published: "Publikacja:",
  sources: "Źródła",
  sourcesChecked: "Źródła sprawdzono",
  breadcrumb: "Ścieżka nawigacji",
  otherGuides: "Inne poradniki",
  pendingLabel: "Do potwierdzenia",
  from: "Od",
  fromYou: "Od Państwa:",
  /** Label of the language button. */
  language: "Język",
  /** Translations only: on Contact, and on the legal and procurement pages. */
  replyLanguage: "Mogą Państwo pisać do nas po polsku. Odpowiadamy po angielsku.",
  translationNote: "To jest tłumaczenie. Wiążąca jest wersja angielska.",
};

/** Contact form. It composes an email in the visitor's own mail program. */
export const form = {
  title: "Wolą Państwo formularz?",
  explanation: "Formularz niczego do nas nie wysyła. Otwiera e-mail, który wysyłają Państwo sami.",
  requiredHint: "Pola są wymagane, chyba że oznaczono je jako opcjonalne.",
  optional: "(opcjonalnie)",
  fields: {
    name: { label: "Imię i nazwisko", autocomplete: "name", required: true },
    organisation: { label: "Organizacja lub projekt", autocomplete: "organization", required: false },
    topic: {
      label: "Czego dotyczy wiadomość?",
      required: false,
      /** `value` matches ?offer= in the address. */
      options: [
        { value: "", label: "Jeszcze nie wiadomo" },
        { value: "project-site", label: "Strona projektu" },
        { value: "institute-site", label: "Strona instytutu" },
        { value: "platform", label: "Platforma" },
        { value: "app", label: "Aplikacja na Androida i iOS" },
        { value: "technical-review", label: "Przegląd techniczny" },
      ],
    },
    deadline: {
      label: "Termin uruchomienia",
      hint: "Na przykład: marzec 2027",
      required: false,
    },
    message: { label: "Wiadomość", hint: "Czego Państwo potrzebują i co już istnieje", required: true },
  },
  submit: "Otwórz e-mail",
  errors: {
    name: "Błąd: proszę podać imię i nazwisko",
    message: "Błąd: proszę napisać krótką wiadomość",
  },
  result: {
    title: "Proszę sprawdzić program pocztowy",
    text: "Powinien otworzyć się e-mail. Trafi do nas dopiero wtedy, gdy go Państwo wyślą.",
    tooLong: "Wiadomość była za długa, aby ją wstawić. Można ją skopiować tutaj.",
    fallback: "Nic się nie otworzyło? Te dane można skopiować do dowolnego e-maila:",
    messageLabel: "Temat i wiadomość",
  },
  /** Subject: "Website enquiry: <topic>, <organisation>". Leave out what is empty. */
  mail: {
    subject: "Zapytanie o stronę internetową",
    name: "Imię i nazwisko",
    organisation: "Organizacja",
    topic: "Temat",
    deadline: "Termin uruchomienia",
    message: "Wiadomość",
  },
};

export const notFound = {
  meta: {
    title: "Nie znaleziono strony",
    description: "Ten adres nie istnieje w serwisie interfacelab.pro. Linki do cen, strony dla zamawiających, poradników i kontaktu.",
  },
  title: "Ta strona nie istnieje",
  text: "Adres może być nieaktualny lub błędnie wpisany.",
  links: [links.home, links.pricing, links.procurement, links.guides, links.contact],
  email: links.email,
};
