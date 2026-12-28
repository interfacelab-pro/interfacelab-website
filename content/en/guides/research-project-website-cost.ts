import type { Guide } from "../types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "How much does a research project website cost?",
    description: "Published budgets from €700 to €54,621, what drives the price, a calculation over three years and costs that are often forgotten.",
    path: "/guides/research-project-website-cost",
  },
  title: "How much does a research project website cost?",
  shortAnswer: `Published figures range from €700 for a ready-made site to more than €50,000 for a site with a database. Project sites from Interface Lab start at ${prices.project} net. Budget for the years after launch as well: hosting and our smaller maintenance plan add about €1,300 a year.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "What do others pay?",
      body: [
        { type: "p", text: "Few agencies publish prices. In December 2026 we read the websites of eleven suppliers that work for research and public clients in Europe. Only one showed figures on the page we read. Calls for offers are a better source, because public buyers often state a budget." },
        {
          type: "table",
          caption: "Published prices and budgets, 2025 and 2026",
          head: ["What was offered or bought", "Amount"],
          rows: [
            ["Ready-made project site from a specialist supplier", "€700 or €1,500, plus €15 a month"],
            ["Our Project site", `from ${prices.project} net`],
            ["Redesign and extension of three Drupal platforms, OPERAS, Brussels, 2026", "about €45,000 net"],
            ["Extension of a WordPress project site with a database, ZOE Institute, Cologne, 2025", "€54,621.85 net"],
          ],
        },
        { type: "p", text: "These amounts buy very different things, so they show a range and no average. Small direct orders are rarely published. We found hardly any public records of them." },
      ],
    },
    {
      id: "drivers",
      title: "What pushes the price up?",
      body: [
        { type: "p", text: "The number of pages matters less than most people expect. Twenty publication pages that share one layout are quick to build. Four pages with four layouts are not." },
        {
          type: "list",
          items: [
            "Page types: every new layout is designed, built and tested.",
            "Languages: each one adds work in the editing system, the menus and the tests. Ask whether translation is included.",
            "Identity: if the project has no logo, someone designs one and gets it through the consortium.",
            "Functions: logins, databases and submissions need security and later support.",
            "Old content: moving 300 news items by hand can take longer than building the site.",
            "Approvals: three rounds of comments from eight partners cost real hours.",
          ],
        },
        { type: "p", text: "You control the last point yourself. Name one person who collects comments and has the final word." },
      ],
    },
    {
      id: "three-years",
      title: "What does it cost over three years?",
      body: [
        { type: "p", text: "The build is paid once. Updates and small changes come every year. Here is one site with three ways of looking after it, using our own prices." },
        {
          type: "table",
          caption: "Project site over three years, net, without hosting, domain and editing system fees",
          head: ["Item", "Care", "Single orders", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x €99 = €1,188; 16 x €85 = €1,360; 12 x €500 = €6,000. */
          rows: [
            ["Website", "€4,500", "€4,500", "€4,500"],
            ["First year", "€1,188", "€1,360", "€6,000"],
            ["Second year", "€1,188", "€1,360", "€6,000"],
            ["Third year", "€1,188", "€1,360", "€6,000"],
            ["Total", "€8,064", "€8,580", "€22,500"],
          ],
        },
        { type: "p", text: "Care covers updates, checks and three hours of small changes a year. Care Plus starts at €500 a month and includes four hours of work every month, so it suits a site that keeps changing. The figures for single orders assume 16 hours a year at €85. That number is an example. With single orders nobody watches the site in between, so your own team has to notice problems." },
        { type: "p", text: "Standard hosting in Germany and a domain cost about €105 a year. The editing system has its own price. Sanity, for example, is free or, with four editors on the paid plan, $720 a year." },
        { type: "p", text: "Ask every supplier for the yearly cost. A quote that contains only the build is incomplete." },
      ],
    },
    {
      id: "after-the-grant",
      title: "What continues after the grant?",
      body: [
        { type: "p", text: "Hosting, the domain, licences and updates all continue for as long as the site is online. Ask your funder early whether it covers costs after the end of the grant. If it does not, decide which partner takes over." },
        { type: "p", text: ["Some institutions make this a condition. The ", { label: "University of Kassel", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " allows sites by external agencies only in justified exceptions. Hosting, maintenance and security must then be funded for the whole life of the site."] },
        { type: "h3", text: "Costs that are often missing from the budget" },
        {
          type: "list",
          items: [
            "Photos, video and paid fonts",
            "Licence fees for the editing system",
            "An independent accessibility audit, if your institution asks for one",
            "Sign language videos and Easy Language texts, if you are a German federal body",
            "Your own time, above all for collecting texts from partners",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Does a Horizon Europe project need its own website?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Ask two more questions. Does your university or institute offer project pages? Do the partners need a neutral address that belongs to none of them? If a page on an existing site is enough, it saves money every year." },
        { type: "p", text: ["What such a site must show: ", { label: "Horizon Europe rules and checklist", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Can we order without a tender?",
      body: [
        { type: "p", text: "It depends on who you are and which law applies. Ask your purchasing office before you ask for quotes. In Germany the limits differ:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "How do we justify the price?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Send a short ", { label: "specification", href: "/guides/website-specification" }, " to several suppliers and ask each of them for the same lines: design, build, accessibility testing, training and handover, yearly costs, and an hourly rate for changes."] },
        { type: "p", text: "Keep the quotes, with one paragraph on why you chose the supplier. If an offer is much cheaper, look at what is missing before you compare totals." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: contract notice, 2025 (PDF)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: request for proposals, June 2026 (PDF)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "University of Kassel: policy for external websites", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Our own prices",
    text: "Three starting prices, and what is not included.",
    link: { label: "Offers and prices", href: "/pricing" },
  },
};
