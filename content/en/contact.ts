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
      "The project, in one sentence",
      "The launch date, and why",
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
      "If it could fit, we suggest a free 30‑minute call.",
      "You get a written offer, or the reason why not.",
    ],
  },
  /** Beside the artwork, one line each. */
  artwork: ["The blue sheet is still empty.", "It is for your project."],
  /** Below the form. */
  company: {
    id: "company",
    text: `${company.legalName} uses your email to answer you.`,
    link: links.privacy,
  },
};
