import type { Guide } from "../types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Horizon Europe project website: rules and checklist",
    description: "What the grant agreement requires on a Horizon Europe project website: EU emblem, funding statement, disclaimer, and what to decide before the grant ends.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "What does a Horizon Europe project website need?",
  shortAnswer: "The EU emblem with the funding statement, and the disclaimer from Article 17.3 of your grant agreement. There is no general rule that every project needs its own website, but your work plan may promise one. Then it is binding.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Is a project website required?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Open Annex 1 of your grant agreement and search for “website”. If it is listed as a deliverable, the date and the content written there apply to you." },
      ],
    },
    {
      id: "must-show",
      title: "What must the website show?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Visibility rules for the website",
          head: ["Element", "Rule"],
          rows: [
            ["EU emblem", "At least as prominent as the other logos. Do not change it or merge it with another logo."],
            ["Size", "At least 1 cm high, according to the emblem guidelines"],
            ["Funding statement", "Next to the emblem, written out in full"],
            ["Disclaimer", "The text of Article 17.3, with the name of your granting authority"],
            ["Other EU logos", "Only the emblem may show the EU's support. Some programmes and joint undertakings also require their own logo."],
          ],
        },
        { type: "p", text: "We suggest the footer of every page, because many visitors never see the home page. If these rules are broken, the grant may be reduced." },
      ],
    },
    {
      id: "content",
      title: "What should be on it?",
      body: [
        { type: "p", text: "The grant agreement asks for information that reaches several audiences, including the public. It does not list pages. This is what we would plan for a small site:" },
        {
          type: "list",
          items: [
            "The aim of the project in plain language, in three sentences",
            "Partners, with links",
            "Results and publications, linked to the repository",
            "News and events",
            "A contact who answers",
            "Grant agreement number, emblem, statement and disclaimer",
            "Legal notice, privacy page and, where the law asks for it, an accessibility statement",
          ],
        },
        { type: "p", text: "Publishing results has its own rule: unless your consortium agreed otherwise, tell the other partners at least 15 days before." },
        { type: "p", text: ["Accessibility depends on who runs the site. See ", { label: "which rules apply", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "How long must it stay online?",
      body: [
        { type: "p", text: "The EU's guide to the grant agreement gives no general number of years. It says that keeping the project website running can continue after the project, if this is required. Check Annex 1 and your call." },
        { type: "p", text: "Decide three things while there is still budget: who pays for the domain, who installs updates, and who can switch the site off. A simple site can be turned into fixed pages that need little care." },
      ],
    },
    {
      id: "cost",
      title: "Can the grant pay for it?",
      body: [
        { type: "p", text: "Communication is part of the project, so its costs can be eligible under the usual conditions. The website is a purchase or a subcontract, depending on how Annex 1 describes it. Ask your project office before you order." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["For amounts, see ", { label: "what a research project website costs", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Horizon Europe Model Grant Agreement v1.2, June 2026, Article 17 and Annex 5", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "European Commission: use of the EU emblem, guidelines for recipients of EU funding (PDF)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "European Commission: communicating and raising EU visibility", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "European Research Executive Agency: how to acknowledge EU funding", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "A site for your project",
    text: "Fixed starting prices, with handover included.",
    link: { label: "Offers and prices", href: "/pricing" },
  },
};
