import type { Guide } from "../types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "What to put in a research website specification",
    description: "Ten points for the specification (Leistungsbeschreibung) of a research website, with sentences you can copy and adapt.",
    path: "/guides/website-specification",
  },
  title: "What to put in a research website specification",
  shortAnswer: "Two to four pages are enough for a small site. State the purpose, the page types, the fixed requirements and what you will check before you pay. Leave the technical solution to the supplier, unless your IT department has set one.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Why write one for a small website?",
      body: [
        { type: "p", text: "Without a specification, three suppliers will quote three different websites. You cannot compare the prices, and purchasing may send the file back." },
        { type: "p", text: "German institutions call this document a Leistungsbeschreibung. The sentences in quotation marks below are examples. Copy them and change what does not fit." },
      ],
    },
    {
      id: "purpose",
      title: "1. Purpose and readers",
      body: [
        { type: "p", text: "Describe the project in two sentences, then name the readers in order of importance. “Everyone interested in our research” does not help a designer." },
        { type: "note", text: "“The website informs hospitals about the study and gives partners a place to publish results. The main readers are clinical staff. Journalists and the funder come second.”" },
      ],
    },
    {
      id: "content",
      title: "2. Page types and content",
      body: [
        { type: "p", text: "List types of pages, for example home, news item, event, person, publication and plain text. Add how many entries you expect in the first year, who delivers texts and images, and in which languages." },
        { type: "note", text: "“The website is in English and German. The client delivers all texts in both languages. The supplier enters the first 20 pages.”" },
      ],
    },
    {
      id: "editing",
      title: "3. Editing",
      body: [
        { type: "p", text: "Say how many people will edit, how often, and what they must be able to change. If your IT department supports only one system, name it here. This requirement can exclude many suppliers, so check that it is a real rule." },
      ],
    },
    {
      id: "data",
      title: "4. Hosting and personal data",
      body: [
        { type: "p", text: "Talk to your data protection officer before you write this part. Ask where data may be stored and which outside services are allowed." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "“The website is hosted in the EU. It loads no fonts, scripts, maps or videos from third parties before the visitor agrees. The offer lists every provider that processes personal data, with its location.”" },
      ],
    },
    {
      id: "accessibility",
      title: "5. Accessibility",
      body: [
        { type: "p", text: "Name a standard, a level and a test. Nobody can check the sentence “The site must be accessible”." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Also say who tests. A test by the supplier and an audit by a third party differ in price and in weight. More on this: ", { label: "which accessibility rules apply to a research website", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "“The website meets the web requirements of EN 301 549 v3.2.1 and WCAG 2.2, level AA. The supplier tests with keyboard, screen reader and an automated tool, and delivers a dated report with open points.”" },
      ],
    },
    {
      id: "funder",
      title: "6. Requirements from the funder",
      body: [
        { type: "p", text: "Copy the exact text and logo rules from your grant agreement. Partners often remember an older version." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Dates",
      body: [
        { type: "p", text: "Give the date on which the site must be online, and the reason. Then count backwards. Put your own approvals in the plan too, because they can take longer than the design." },
        { type: "note", text: "“The website must be online on 30 June, because a report to the funder is due. The client comments on drafts within ten working days.”" },
      ],
    },
    {
      id: "acceptance",
      title: "8. Acceptance and payment",
      body: [
        { type: "p", text: "Write down what you will check before you accept the work. This protects both sides from an argument about taste at the end. For example:" },
        {
          type: "list",
          items: [
            "All agreed page types work on phone and desktop.",
            "Two of your editors have published a page without help.",
            "The accessibility report is delivered, and its open points are agreed.",
            "Before consent, the site makes no request to a third party.",
          ],
        },
        { type: "p", text: "Link each payment to a deliverable that you have accepted." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Who hosts the site after the project ends?",
      body: [
        { type: "p", text: "Decide this now and write it down. State how long the site must stay online and who is responsible when the project team no longer exists. Ask for hosting and maintenance as a separate yearly price." },
        { type: "note", text: "“The website stays online for five years after the project ends. The offer states the yearly cost of hosting, updates and backups.”" },
      ],
    },
    {
      id: "handover",
      title: "10. Rights and handover",
      body: [
        { type: "p", text: "List what you want to receive: source code, design files, access to all accounts and written instructions. Register domain and hosting to your organisation from the first day." },
        { type: "note", text: "“With the final payment the client receives all rights to the code and design made for this order. Another supplier must be able to continue the work with the documents delivered.”" },
      ],
    },
    {
      id: "compare",
      title: "How do we compare the offers?",
      body: [
        { type: "p", text: ["Fix the criteria before the offers arrive. Two published calls show how project buyers do it. The ", { label: "ZOE Institute (PDF)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " gave 40% to price, 30% to experience and technical background, and 10% each to public or EU project experience, language, and inclusive, barrier-free design. ", { label: "OPERAS (PDF)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " gave 30 points to price and 14 each to accessibility, to design and to the implementation plan."] },
        { type: "p", text: ["For a small order, a table with price, missing items and open questions may be enough. Your purchasing office knows which form it needs. For the budget itself, see ", { label: "how much a research project website costs", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: contract notice, 2025 (PDF)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: request for proposals, June 2026 (PDF)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Our answers to these points",
    text: "Hosting, personal data, accessibility and handover at Interface Lab, on one page.",
    link: { label: "For procurement and data protection", href: "/procurement" },
  },
};
