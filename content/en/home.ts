import type { Meta, RichText } from "./types";
import { procurementShort } from "./procurement";
import { buttons, links, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Websites for research projects | Interface Lab",
  description: `Websites for research projects and institutes, from ${prices.project} net. Hosting, data protection and accessibility answered on one page for purchasing.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Research websites, paperwork included",
    lead: "We design and build websites for research projects and institutes, and answer what purchasing, data protection and accessibility offices will ask.",
    price: `From ${prices.project}, net of VAT`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** Front sheet of the hero object. Same source as /procurement. */
    sheet: {
      title: "For procurement and data protection",
      rows: [
        procurementShort.supplier,
        procurementShort.prices,
        procurementShort.accessibility,
      ],
    },
  },

  who: {
    id: "who",
    title: "You have a launch date, and three offices that can stop it.",
    items: [
      { title: "Research consortia", text: "Many partners, one public website, a date in the work plan." },
      { title: "Institutes and programmes", text: "Your own budget and audience, with central IT watching." },
      { title: "Foundations and spin-offs", text: "Fewer rules. The same questions about cost and handover." },
    ],
    note: [
      "Does your university offer a free project page that covers your needs? Use it. ",
      { label: "When to choose someone else", href: "/about#not-a-fit" },
    ] as RichText,
  },

  offers: {
    id: "offers",
    title: "Three offers, three starting prices",
    items: [
      {
        id: "project-site",
        name: "Project site",
        price: prices.project,
        text: "One public website your team can edit.",
        link: { label: "Project site in detail", href: "/pricing#project-site" },
      },
      {
        id: "institute-site",
        name: "Institute site",
        price: prices.institute,
        text: "Adds a visual identity and more languages.",
        link: { label: "Institute site in detail", href: "/pricing#institute-site" },
      },
      {
        id: "platform",
        name: "Platform",
        price: prices.platform,
        text: "Adds a login, a database or links to other systems.",
        link: { label: "Platform in detail", href: "/pricing#platform" },
      },
    ],
    note: prices.vatNote,
    link: buttons.costGuide,
  },

  checks: {
    id: "checks",
    title: "What the three offices will ask",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Each sheet is one page of this website, as long as its text. The longest, in blue, answers your three offices.",
    items: [
      {
        office: "Purchasing",
        question: "Who are we buying from, and what exactly?",
        answer: "You get a written offer with a fixed price, deliverables and exclusions. Our company details are public.",
        link: { label: "Answers for purchasing", href: "/procurement#supplier" },
      },
      {
        office: "Data protection",
        question: "Where does the data go?",
        answer: "Project and Institute sites run at Hetzner in Germany by default. For a Platform, the offer names the host. The editing system, Sanity, is a US company. We tell you what each one stores.",
        link: { label: "Answers for data protection", href: "/procurement#data-protection" },
      },
      {
        office: "Accessibility",
        question: "Who tested it, and how?",
        answer: "We test by hand and with a tool, in every offer. You receive the report, with its open points.",
        link: { label: "Answers on accessibility", href: "/procurement#accessibility" },
      },
    ],
    close: { label: "Open the page to forward", href: "/procurement" },
  },

  currentProject: {
    id: "current-project",
    title: "A research organisation in Germany, in progress",
    text: "A new website, now being built. We publish results once they are measured and the client agrees.",
    link: { label: "How we decide", href: "/work" },
  },

  process: {
    id: "process",
    title: "Five steps, and your part in each",
    steps: [
      { title: "Call", text: "30 minutes, free.", fromYou: "the launch date and who must approve" },
      { title: "Offer", text: "Fixed price, scope and acceptance criteria in writing.", fromYou: "one person who decides" },
      { title: "Design", text: "Every type of page, for phone and desktop.", fromYou: "comments collected from all partners" },
      { title: "Build", text: "On a private preview site, with a short report each week.", fromYou: "texts and images" },
      { title: "Launch", text: "You accept the site. We hand over code, access and instructions.", fromYou: "a check against the agreed criteria" },
    ],
    note: "Each offer contains a timeline. It depends on your content and your approvals.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "The site has to work without us",
    items: [
      { title: "Handover", text: "You hold the code, the accounts and written instructions." },
      { title: "Corrections", text: "We correct our own defects at no cost and answer questions for 30 days." },
      { title: "Maintenance", text: `${prices.careMonth} a month for Care, billed yearly. Or ${prices.hourly} an hour without a plan.` },
      { title: "If we stop", text: "Another developer can continue with what you hold." },
    ],
    link: { label: "What if you stop working with us?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "When must it be online?",
    email: links.email,
    action: buttons.contact,
  },
};
