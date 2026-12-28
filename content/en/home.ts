import type { Meta } from "./types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Websites for research projects | Interface Lab",
  description: `Websites for research projects and institutes, from ${prices.project} net. Hosting, data protection and accessibility answered on one page for purchasing.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Websites for publicly funded research",
    lead: "Interface Lab designs and builds sites for projects and institutes, and answers what purchasing and data protection will ask.",
    price: `From ${prices.project}, net of VAT`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets in public/pictures/hero-*. */
    pictureAlt: "Six documents from Interface Lab: offer, processor contract, development, weekly report, accessibility report and instructions.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "You have a launch date, and three offices that can stop it.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Each sheet is one page of this website. The longest, in blue, answers your three offices.",
    items: [
      {
        office: "Purchasing",
        question: "Who are we buying from?",
        href: "/procurement#supplier",
        answer: "An Estonian company, at a fixed price in writing.",
      },
      {
        office: "Data protection",
        question: "Where does the data go?",
        href: "/procurement#data-protection",
        answer: "To the host and editing system we choose with you. The offer states where. For AI help, texts go to Anthropic, a US company.",
      },
      {
        office: "Accessibility",
        question: "Who tests it?",
        href: "/procurement#accessibility",
        answer: "We do, by hand and with a tool. You get the report.",
      },
    ],
    close: { label: "Open the procurement page", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Three offers, three starting prices",
    items: [
      { name: "Project site", price: prices.project, text: "A website your team can edit.", href: "/pricing#project-site" },
      { name: "Institute site", price: prices.institute, text: "Adds an identity and more languages.", href: "/pricing#institute-site" },
      { name: "Platform", price: prices.platform, text: "Adds a login or a database.", href: "/pricing#platform" },
    ],
    note: "All prices are net of VAT. We can add an app for Android and iOS and quote it separately.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Five steps, and what you bring to each",
    steps: [
      { title: "Call", fromYou: "Launch date, and who approves", text: "30 minutes, free." },
      { title: "Offer", fromYou: "One person who decides", text: "a fixed price, the scope and the acceptance criteria, in writing." },
      { title: "Design", fromYou: "One set of comments", text: "every type of page, for phone and desktop. Please collect the comments of all partners first." },
      { title: "Build", fromYou: "Texts or notes, and images", text: "on a private preview site, with a short report each week." },
      { title: "Launch", fromYou: "A final check", text: "you check the site against the agreed criteria and accept it. We hand over code, access and instructions." },
    ],
    fold: "What we do in each step",
    note: "Each offer contains a timeline. It depends on your content and your approvals.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Four documents you keep",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Offer", text: "Before you order: fixed price and scope" },
      { id: "weekly-report", title: "Weekly report", text: "Every week: what was done, what comes next" },
      { id: "accessibility-report", title: "Accessibility report", text: "At launch, with the open points" },
      { id: "instructions", title: "Instructions", text: "At launch, to run the site without us" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "The code is yours after the final payment. Hosting and domain are in your name.",
    link: { label: "What if Interface Lab stops working?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "When must it be online?",
    action: buttons.contact,
  },
};
