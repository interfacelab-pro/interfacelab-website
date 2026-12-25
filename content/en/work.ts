import type { Meta } from "./types";
import { pending } from "./pending";
import { links } from "./shared";

const meta: Meta = {
  title: "Current work",
  description: "One website for a research organisation in Germany, in progress. How we decide, and which of our decisions you can check on this website.",
  path: "/work",
};

export const work = {
  meta,
  title: "One project, in progress",

  status: {
    id: "status",
    label: "Status",
    value: "In progress",
    text: "A website for a research organisation in Germany.",
  },

  situation: {
    id: "situation",
    title: "The situation",
    text: "In research organisations, more people can say no. A website touches purchasing, data protection, IT, communications and the scientists themselves. So we ask the difficult questions first, while a change still costs little.",
    /** Task and decisions of the client project, once the client agrees. */
    detail: pending.projectDetail,
  },

  decisions: {
    id: "decisions",
    title: "Decisions you can check on this website",
    intro: "We cannot publish the client's decisions, so here are ours. Open your browser's developer tools and test them.",
    labels: { question: "Question", choice: "Choice", reason: "Reason" },
    items: [
      {
        question: "Do we need visitor statistics?",
        choice: "No analytics",
        reason: "Without tracking there is no cookie banner. The price is that we do not know how many people read this page.",
      },
      {
        question: "Where do fonts and images come from?",
        choice: "Same address as the page",
        reason: "Fonts and images come from interfacelab.pro, like the page itself. Your browser contacts only our host. That leaves less to explain to a data protection officer.",
      },
      {
        question: "How should the contact form work?",
        choice: "Your own mail program",
        reason: "The form writes an email that you send yourself. This is less convenient than a normal form, and no form data passes through our website.",
      },
      {
        question: "What happens to the page for purchasing?",
        choice: "It prints as a document",
        reason: "Offices file things. The page keeps its questions, tables and date on paper.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Questions we settle before the design",
    items: [
      { title: "Who approves?", text: "We write down which office decides on what." },
      { title: "Who will edit?", text: "The number of editors and their experience decide which editing system fits." },
      { title: "Where may data be stored?", text: "A video player that data protection rejects should never reach the draft." },
      { title: "What counts as finished?", text: "Both sides test against the same written list." },
      { title: "Who is responsible in five years?", text: "Somebody pays for the domain and installs the updates. We want that role in the handover document." },
    ],
  },

  notYet: {
    id: "not-yet",
    title: "What we will publish",
    text: "The website is not online yet. When it is, and if the client agrees, we will publish what was built, what we measured and what we would do differently.",
  },

  closing: {
    title: "You would be an early client",
    text: "A technical review is a small first order. You see how we work before you commit to a website.",
    action: links.contact,
    secondary: { label: "Technical review", href: "/pricing#technical-review" },
  },
};
