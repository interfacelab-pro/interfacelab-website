import { project } from "@/lib/project";
import type { Meta } from "./types";
import { links, prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "How we work",
  description:
    project?.work.description ??
    "How Interface Lab plans a research website: no analytics, no third-party requests, and five questions settled before the first design.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "How we work",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "You can check it on this website." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Four decisions we made here",
    labels: { question: "Question", choice: "Choice", reason: "Reason" },
    items: [
      {
        question: "Do we count visitors?",
        choice: "No analytics",
        reason: "Without tracking there is no cookie banner. The price is that we see only rough visitor numbers, not what people do on a page.",
      },
      {
        question: "Where do fonts and images load from?",
        choice: "Our own address",
        reason: "They come from interfacelab.pro, like the page itself, and your browser contacts only our host. That leaves less to explain to a data protection officer. Open your browser's developer tools and test it.",
      },
      {
        question: "How does the contact form work?",
        choice: "Through your mail program",
        reason: "The form writes an email that you send yourself. This is less convenient than a normal form, and no form data passes through our website.",
      },
      {
        question: "What can purchasing file?",
        choice: "A page that prints as a document",
        reason: "On paper, the page for purchasing keeps its questions, tables and date.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Questions we settle while changes are cheap",
    /** Under the artwork. It names the number of questions below. */
    artwork: "Our side and yours. Five questions are settled before the first design.",
    items: [
      { title: "Who approves?", text: "We write down which office decides on what. In research organisations, more people can say no." },
      { title: "Who will edit?", text: "The number of editors and their experience decide which editing system fits." },
      { title: "Where may data be stored?", text: "A video player that data protection rejects should never reach the draft." },
      { title: "What counts as finished?", text: "Both sides test against the same written list." },
      { title: "Who is responsible in five years?", text: "Somebody pays for the domain and installs the updates. We want that role in the handover document." },
    ],
  },

  closing: {
    title: "See how we work on your site",
    text: `Start with a technical review for ${prices.review} net. You keep an ordered list of improvements.`,
    action: { label: "Ask for a review", href: "/contact?offer=technical-review#form" },
    secondary: { label: "About the review", href: "/pricing#technical-review" },
  },
};
