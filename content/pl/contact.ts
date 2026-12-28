import type { Meta } from "../en/types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Kontakt",
  description: "Adres contact@interfacelab.pro lub formularz, który otwiera e-mail w Państwa programie pocztowym. Co warto podać w pierwszej wiadomości.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Prosimy opowiedzieć nam o projekcie",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Co warto podać w pierwszym e-mailu",
    include: [
      "Projekt w jednym zdaniu",
      "Termin uruchomienia i jego powód",
      "Języki i liczba partnerów",
      "Budżet, jeśli jest ustalony",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "Co dzieje się potem",
    items: [
      "Czytamy e-mail i odpisujemy z pytaniami.",
      "Jeśli współpraca wydaje się możliwa, proponujemy bezpłatną 30‑minutową rozmowę.",
      "Otrzymują Państwo pisemną ofertę albo wyjaśnienie, dlaczego jej nie składamy.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["Niebieski arkusz jest jeszcze pusty.", "Czeka na Państwa projekt."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} wykorzystuje Państwa e-mail, aby na niego odpowiedzieć.`,
    link: links.privacy,
  },
};
