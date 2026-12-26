import { project } from "@/lib/project";
import type { Meta } from "./types";
import { links } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Work",
  description:
    project?.work.description ??
    "A website for a research organisation in Germany, the decisions you can check on this website, and the questions we settle before design.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Our work",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "A website for a research organisation in Germany." },
  situation: { id: "situation" },
  /** Without the project. With it, the link to the project stands here. */
  notYet: { id: "not-yet", text: "We do not name the client. You can check how we work on this website itself." },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Decisions you can check on this website",
    labels: { question: "Question", choice: "Choice", reason: "Reason" },
    items: [
      {
        question: "Do we count visitors?",
        choice: "No analytics",
        reason: "Without tracking there is no cookie banner. The price is that we do not know how many people read this page.",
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
    title: "You would be an early client",
    text: "A technical review is a small first order that shows how we work.",
    action: links.contact,
    secondary: { label: "Technical review", href: "/pricing#technical-review" },
  },
};
