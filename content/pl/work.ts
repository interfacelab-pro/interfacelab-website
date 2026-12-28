import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { links, prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Jak pracujemy",
  description:
    project?.work.description ??
    "Jak Interface Lab planuje stronę dla nauki: bez analityki, bez połączeń z innymi firmami i z pięcioma pytaniami rozstrzygniętymi przed projektem graficznym.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Jak pracujemy",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Można to sprawdzić na tej stronie." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Cztery decyzje, które tu podjęliśmy",
    labels: { question: "Pytanie", choice: "Wybór", reason: "Powód" },
    items: [
      {
        question: "Czy liczymy odwiedziny?",
        choice: "Bez analityki",
        reason: "Bez śledzenia nie ma banera cookie. Ceną jest to, że znamy tylko przybliżoną liczbę odwiedzin, a nie to, co użytkownicy robią na stronie.",
      },
      {
        question: "Skąd ładują się czcionki i obrazy?",
        choice: "Z naszego adresu",
        reason: "Pochodzą z interfacelab.pro, tak jak sama strona, a przeglądarka łączy się tylko z naszym hostingiem. Dzięki temu mniej trzeba wyjaśniać inspektorowi ochrony danych. Można to sprawdzić w narzędziach deweloperskich przeglądarki.",
      },
      {
        question: "Jak działa formularz kontaktowy?",
        choice: "Przez program pocztowy",
        reason: "Formularz przygotowuje e-mail, który wysyłają Państwo sami. Jest to mniej wygodne niż zwykły formularz, ale żadne dane z formularza nie przechodzą przez naszą stronę.",
      },
      {
        question: "Co dział zamówień może dołączyć do akt?",
        choice: "Stronę, która drukuje się jak dokument",
        reason: "Strona dla zamawiających zachowuje na papierze pytania, tabele i datę.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Co ustalamy, dopóki zmiany są tanie",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Nasza część i Państwa część. Pięć pytań rozstrzygamy przed pierwszym projektem graficznym.",
    items: [
      { title: "Kto akceptuje?", text: "Zapisujemy, który dział o czym decyduje. W instytucjach badawczych więcej osób może powiedzieć „nie”." },
      { title: "Kto będzie redagować?", text: "Od liczby osób i ich doświadczenia zależy, który system CMS będzie odpowiedni." },
      { title: "Gdzie wolno przechowywać dane?", text: "Odtwarzacz wideo, na który nie zgodzi się ochrona danych, nie powinien w ogóle trafić do projektu graficznego." },
      { title: "Kiedy praca jest skończona?", text: "Obie strony sprawdzają wynik według tej samej pisemnej listy." },
      { title: "Kto będzie odpowiadać za stronę za pięć lat?", text: "Ktoś płaci za domenę i instaluje aktualizacje. Chcemy, aby ta rola była zapisana w dokumencie przekazania." },
    ],
  },

  closing: {
    title: "Nasza praca na przykładzie Państwa strony",
    text: `Na początek proponujemy przegląd techniczny za ${prices.review} netto. Otrzymują Państwo uporządkowaną listę ulepszeń.`,
    action: { label: "Zapytanie o przegląd", href: "/contact?offer=technical-review#form" },
    secondary: { label: "O przeglądzie", href: "/pricing#technical-review" },
  },
};
