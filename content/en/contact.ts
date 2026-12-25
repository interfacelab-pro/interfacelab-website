import type { Meta } from "./types";
import { buttons, company, form, links } from "./shared";

const meta: Meta = {
  title: "Contact",
  description: "Write to contact@interfacelab.pro, or use the form that opens an email in your own mail program. What to include in your first message.",
  path: "/contact",
};

export const contact = {
  meta,
  title: "Tell us about your project",
  email: {
    id: "email",
    link: links.email,
    copy: buttons.copyAddress,
    includeTitle: "Helpful in a first email",
    include: [
      "What the project does, in one sentence",
      "The date the site must be online, and why",
      "Languages and number of partners",
      "Your budget, if it is fixed",
    ],
  },
  form: { id: "form", ...form },
  next: {
    id: "next",
    title: "What happens then",
    items: [
      "We read your email and reply with questions.",
      "If it could fit, we suggest a free call of 30 minutes.",
      "You get a written offer, or the reason why we are not the right supplier.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["This sheet is still empty.", "It is for your project."],
  company: {
    id: "company",
    title: "Who receives it",
    lines: [company.legalName, company.street, company.city, company.country],
    privacyNote: "We use your email to answer you.",
    link: links.privacy,
  },
};
