import type { Meta, Question } from "./types";
import { legal } from "./legal-facts";
import { buttons, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Research website prices: from €4,500",
  description: "Project site from €4,500, Institute site from €7,500, Platform from €12,000, all net. What is included, what costs extra and when you pay.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Best for", project: "One funded project", institute: "An institute, department or programme", platform: "Data, members or submissions" },
  { label: "Price, net", project: `From ${prices.project}`, institute: `From ${prices.institute}`, platform: `From ${prices.platform}` },
  { label: "Languages", project: "One", institute: "More than one", platform: "More than one" },
  { label: "Visual identity", project: "Uses your logo", institute: "Logo and brand guidelines", platform: "Extended guidelines and templates" },
  { label: "Search engine setup", project: "Basic", institute: "Extended", platform: "Extended" },
  { label: "Hosting by default", project: "Hetzner, Germany", institute: "Hetzner, Germany", platform: "Host named in the offer" },
  { label: "Login, database or search", project: "Not included", institute: "Not included", platform: "As agreed" },
  { label: "Links to other systems", project: "Not included", institute: "Not included", platform: "As agreed" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "How much does a project website cost?",
    answer: [
      { type: "p", text: `A Project site starts at ${prices.project} net of VAT. The written offer states a fixed price for the scope we agree. A later change is quoted before we start on it.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Why not take a site for €700?",
    answer: [
      { type: "p", text: "If a ready-made template fits your content, take it. Low prices usually mean a finished layout that you fill yourself." },
      { type: "p", text: "Our price covers a design made for your project, accessibility tests by hand with a report, a training session for your editors and a written handover. Check whether the cheaper quote names these four points." },
    ],
  },
  {
    id: "university-system",
    question: "Why not use our university's own system?",
    answer: [
      { type: "p", text: "Use it if it covers your needs. It costs less and your IT department looks after it." },
      { type: "p", text: "A separate site makes sense when several partners need a neutral address, when the project needs functions the system lacks, or when the site must outlive one partner's involvement. Some universities allow external sites only as an exception, so ask first." },
    ],
  },
  {
    id: "yearly-cost",
    question: "What will the site cost each year?",
    answer: [
      { type: "p", text: "Plan for hosting, the domain, the editing system and maintenance. For a Project site or Institute site on our default setup:" },
      {
        type: "table",
        caption: "Yearly running costs, net, at provider prices of December 2026",
        head: ["Item", "Per year"],
        rows: [
          ["Hosting with Hetzner, and a domain", "about €105"],
          ["Sanity, free plan", "$0"],
          ["Sanity, paid plan with four editors", "$720"],
          ["Maintenance, Care", prices.careYear],
          ["Maintenance, Care Plus", `from ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "On Sanity's free plan every editor is an administrator, so we suggest the paid plan for larger teams. The offer lists the costs for your site." },
      { type: "p", text: ["Our guide has a calculation over three years: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  title: "Offers and prices",
  lead: "A figure for your budget and a scope you can compare.",
  vatNote: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Project site",
        price: prices.project,
        text: "For a funded project with partners, news, events and results to publish.",
        limit: "One language. Your existing logo.",
        action: { label: "Ask about the Project site", href: "/contact?offer=project-site" },
      },
      {
        id: "institute-site",
        name: "Institute site",
        price: prices.institute,
        text: "For an institute, department, programme or foundation that also needs an identity and more than one language.",
        limit: "Translation of your texts is not included.",
        action: { label: "Ask about the Institute site", href: "/contact?offer=institute-site" },
      },
      {
        id: "platform",
        name: "Platform",
        price: prices.platform,
        text: "For projects where visitors log in, search data or submit something.",
        limit: "The functions decide the price, so we quote after a scoping call.",
        action: { label: "Ask about the Platform", href: "/contact?offer=platform" },
      },
    ],
  },

  included: {
    id: "included",
    title: "The same in every offer",
    items: [
      "Built to WCAG 2.2 AA, tested, with a written report",
      "Design for phone and desktop",
      "An editing system (CMS) for your team, by default Sanity",
      "A contact form that delivers to your mailbox",
      "No tracking by default",
      "One named contact",
      "Training, code, access and written instructions",
      "30 days of support after launch",
    ],
    note: legal.wcagReference.text,
  },

  compare: {
    id: "compare",
    title: "What differs",
    caption: "Differences between Project site, Institute site and Platform",
    columns: { feature: "Feature", project: "Project site", institute: "Institute site", platform: "Platform" },
    rows: compareRows,
    note: "The offer states the number of page types and languages.",
  },

  technicalReview: {
    id: "technical-review",
    title: "Start with a technical review",
    price: prices.review,
    text: "We check the speed, usability, accessibility and technology of your current website. You get a written list of what to change, and in which order.",
    points: [
      "You keep the report, whatever you decide.",
      `Order a project within 90 days and we deduct the ${prices.review}.`,
      "It is our own assessment and does not replace an independent accessibility audit.",
    ],
    action: { label: "Ask for a technical review", href: "/contact?offer=technical-review" },
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Extra work",
    price: prices.hourly,
    unit: "per hour",
    text: "For changes outside the agreed scope and for sites without a maintenance contract. You receive a record of the hours.",
  },

  maintenance: {
    id: "maintenance",
    title: "Maintenance",
    text: "Optional, in two plans. Hosting, domain and fees for the editing system are separate, and you pay them to the provider.",
    plans: maintenancePlans,
    hours: maintenanceHours,
    extra: `Work beyond the included hours costs ${prices.hourly} an hour and is agreed in writing first. For a funded project, Care can run until the project ends, for up to 36 months. Check whether your funder accepts payment in advance.`,
    without: `Without a plan, your IT department can install the updates with our instructions, or you order them one by one at ${prices.hourly} an hour.`,
  },

  payment: {
    id: "payment",
    title: "When you pay",
    public: {
      title: "Public bodies and grant-funded projects",
      text: "You pay for what you have accepted.",
      steps: [
        { share: "40%", when: "after you accept the design" },
        { share: "40%", when: "after you accept the build" },
        { share: "20%", when: "after launch" },
      ],
    },
    private: {
      title: "Private organisations",
      text: "You pay a deposit, and 70% before launch.",
      steps: [
        { share: "30%", when: "with the order" },
        { share: "40%", when: "when you approve the design" },
        { share: "30%", when: "at launch" },
      ],
    },
    link: { label: "Payment, defects and cancellation", href: "/procurement#payment" },
  },

  exclusions: {
    id: "exclusions",
    title: "What is not included",
    items: [
      "Writing, translating and proofreading texts",
      "Photography, video, and paid images or fonts",
      "German Sign Language videos and Easy Language texts",
      "An independent accessibility audit",
      "Making existing PDF files accessible",
      "Hosting, domain and licence fees",
      "Legal texts and legal advice",
      "Moving content from an old website",
    ],
    note: "Tell us if you need one of these. It becomes a separate line in the offer, or we tell you which kind of specialist to ask.",
  },

  questions: { id: "questions", title: "Remaining questions", items: questions },

  closing: {
    title: "Which date is in your work plan?",
    action: links.contact,
    secondary: buttons.procurement,
  },
};
