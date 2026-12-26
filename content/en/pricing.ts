import type { Meta, Question } from "./types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Research website prices: from €4,500",
  description: "Project site from €4,500, Institute site from €7,500, Platform from €12,000, all net. What is included, what costs extra and when you pay.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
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
    question: "What does a project website cost?",
    answer: [
      { type: "p", text: `A Project site starts at ${prices.project} net of VAT. The written offer fixes the price for the scope we agree. We quote a later change before we start on it.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Why not a site for €700?",
    answer: [
      { type: "p", text: "If a ready-made template fits your content, take it. A low price usually means a finished layout that you fill yourself." },
      { type: "p", text: "Our price covers a design made for your project, accessibility tests by hand with a report, a training session for your editors and a written handover. Check whether the cheaper quote names these four points." },
    ],
  },
  {
    id: "university-system",
    question: "Why not our university's system?",
    answer: [
      { type: "p", text: "Use it if it covers your needs. It costs less, and your IT department looks after it." },
      { type: "p", text: "A separate site makes sense when several partners need a neutral address, when the system lacks a function you need, or when the site must outlive one partner's involvement. Some universities allow external sites only as an exception, so ask first." },
    ],
  },
  {
    id: "yearly-cost",
    question: "What are the yearly costs?",
    answer: [
      { type: "p", text: "Hosting, the domain, the editing system and maintenance. For a Project site or Institute site on our default setup:" },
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
      { type: "p", text: ["Our guide calculates three years: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  title: "Offers and prices",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Project site",
        price: prices.project,
        text: "For a funded project with news, events and results.",
        limit: "One language. Your existing logo.",
        action: { label: "Ask about the Project site", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Institute site",
        price: prices.institute,
        text: "For an institute, programme or foundation that needs an identity and more languages.",
        limit: "Translation is not included.",
        action: { label: "Ask about the Institute site", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Platform",
        price: prices.platform,
        text: "Visitors log in, search data or submit something.",
        limit: "We quote after a scoping call.",
        action: { label: "Ask about the Platform", href: "/contact?offer=platform#form" },
      },
    ] as const,
  },

  included: {
    id: "included",
    title: "In every offer",
    items: [
      "Built to WCAG 2.2 AA, with a test report",
      "Design for phone and desktop",
      "An editing system, by default Sanity",
      "A contact form to your mailbox",
      "No tracking by default",
      "One named contact",
      "Training, code, access and written instructions",
      "30 days of support after launch",
    ],
  },

  /** Beside `included`, so both lists have the same number of items. */
  exclusions: {
    id: "exclusions",
    title: "Not included",
    items: [
      "Writing, translating and proofreading",
      "Photos, video, paid images and fonts",
      "German Sign Language and Easy Language",
      "An independent accessibility audit",
      "Making existing PDFs accessible",
      "Hosting, domain and licence fees",
      "Legal texts and advice",
      "Moving an old website's content",
    ],
    note: "Need one? We quote it separately, or tell you which kind of specialist to ask.",
  },

  compare: {
    id: "compare",
    title: "What differs",
    caption: "Differences between Project site, Institute site and Platform",
    feature: "Feature",
    columns: {
      project: { name: "Project site", price: `from ${prices.project}` },
      institute: { name: "Institute site", price: `from ${prices.institute}` },
      platform: { name: "Platform", price: `from ${prices.platform}` },
    },
    rows: compareRows,
    note: "The offer states the number of page types and languages.",
  },

  payment: {
    id: "payment",
    title: "When you pay",
    plans: [
      {
        title: "Public bodies and grant-funded projects",
        steps: [
          { share: "40%", when: "after you accept the design" },
          { share: "40%", when: "after you accept the build" },
          { share: "20%", when: "after launch" },
        ],
      },
      {
        title: "Private organisations",
        steps: [
          { share: "30%", when: "with the order" },
          { share: "40%", when: "when you approve the design" },
          { share: "30%", when: "at launch" },
        ],
        note: "70% is due before launch.",
      },
    ] as { title: string; steps: { share: string; when: string }[]; note?: string }[],
    link: { label: "Payment, defects and cancellation", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Optional maintenance",
    /** Name in the structured data. */
    name: "Maintenance",
    plans: maintenancePlans,
    nights: "No service at night or on weekends.",
    fold: "Hours, extra work and no plan",
    details: [
      `${officeHours} The times in both plans are reply and start times, not repair times.`,
      "Changes outside the agreed scope or the included hours are agreed in writing first. You receive a record of the hours.",
      "You pay hosting, domain and editing system fees directly to the provider.",
      "For a funded project, Care can run until the project ends, for up to 36 months. Check whether your funder accepts payment in advance.",
      "Without a plan, your IT department can install the updates with our instructions. Or you order them one by one, at the hourly rate.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Extra work",
    price: prices.hourly,
    unit: "per hour",
  },

  technicalReview: {
    id: "technical-review",
    title: "Technical review",
    price: prices.review,
    text: "We check your website's speed, usability, accessibility and technology. You keep a written, ordered list of changes.",
    limits: ["Deducted if you order a project within 90 days.", "It does not replace an independent audit."],
    action: { label: "Ask for a review", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Remaining questions", items: questions },

  closing: {
    title: "Which date is in your work plan?",
    action: links.contact,
    secondary: links.procurement,
  },
};
