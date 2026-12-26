import { project } from "@/lib/project";
import type { Meta, Section } from "./types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Accessibility statement",
  description: "Which standard interfacelab.pro is built to, how we test it, the results and known gaps, and how to report a barrier.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Standard",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `This statement covers the website ${company.domain}. We publish it voluntarily.` },
    ],
  },
  {
    id: "test",
    title: "How we test",
    body: [
      { type: "p", text: "Our test is a self-assessment, run with the help of AI tools. It covers every page:" },
      {
        type: "list",
        items: [
          "operation with the keyboard only",
          "reading order and names of controls, read from the browser's accessibility tree",
          "zoom to 200% and 400%, and larger text spacing",
          "contrast of text, fields and focus",
          "the setting for reduced motion",
          "an automated checker",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Results and known gaps",
    body: [
      { type: "p", text: "We tested all pages on 25 December 2026 in Google Chrome, on a preview before launch, against WCAG 2.2, levels A and AA. The test found one failure, which we have corrected: German terms were not marked as German. The automated checker, axe-core 4.10.3, reported no errors." },
      { type: "p", text: "The design changed after that. On 26 December 2026 we repeated these checks on all pages, in the same browser: the automated checker, operation with the keyboard, contrast, zoom, larger text and text spacing. Later that day we checked again and corrected four points: an error in the contact form that was not always announced, two more foreign terms that were not marked, column names read twice in tables on phones, and a caption that was hard to read in high-contrast mode." },
      { type: "p", text: "These points are open:" },
      {
        type: "list",
        items: [
          "We have not yet tested with a real screen reader, and no person with a disability took part.",
          "We have not yet tested in Safari, in Firefox or on real phones.",
          ...(project ? [project.texts.picturesNote] : []),
          "The contact form needs a mail program. Without one, you can copy the email address and your text. The copy buttons need JavaScript, but the address is always shown on the page.",
        ],
      },
      { type: "p", text: "A test like this cannot find every barrier, so we do not claim that this website fully meets the standard." },
    ],
  },
  {
    id: "report",
    title: "Report a problem",
    body: [
      { type: "p", text: ["Write to ", links.email, ". Tell us which page it is, what you wanted to do, and which browser or assistive technology you use. We will tell you what we can fix, and send you the content in another form if you need it sooner."] },
      { type: "p", text: "The contact form opens your mail program. If that does not work for you, use the email address directly." },
    ],
  },
  {
    id: "company",
    title: "Who publishes this website",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Accessibility statement",
  lead: "If something here does not work for you, we want to know.",
  updated: "2026-12-26",
  sections,
};
