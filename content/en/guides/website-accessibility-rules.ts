import type { Guide } from "../types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Which accessibility rules apply to a research website?",
    description: "How to find out whether the law covers your project or institute, which WCAG version counts today and what a public body must publish.",
    path: "/guides/website-accessibility-rules",
  },
  title: "Which accessibility rules apply to a research website?",
  shortAnswer: "It depends on who operates the website. A public-sector body must make its website accessible. The reference standard is EN 301 549, which uses WCAG 2.1 AA today. In Germany, federal or state law adds duties such as an accessibility statement. For a private organisation, accessibility may still be a condition of its funding.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "Does the law apply to our institute?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "In a consortium, ask which partner operates the website. A site run by a public university is in a different position from one run by a private association, even if both show the same project." },
        {
          type: "table",
          caption: "First orientation. Your legal office has to confirm it.",
          head: ["Operator of the website", "Likely position"],
          rows: [
            ["Public university, state or federal institute", "Public-sector rules apply"],
            ["Institute under private law, mainly state-funded", "Can be covered: check funding and control"],
            ["Private foundation or association", "Often not covered: check the conditions of your grant"],
            ["Independent research spin-off", "Usually outside the public-sector rules"],
          ],
        },
        { type: "p", text: "In Germany, federal bodies follow federal law and state bodies follow the law of their state. Each of the 16 states has its own rules, so do not copy a text from another institute without checking." },
      ],
    },
    {
      id: "version",
      title: "Which WCAG version is required?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "For a new website we suggest building to WCAG 2.2 AA now. It adds a few criteria, for example on the size of click targets and on repeated entries in forms. In the contract, name the EN 301 549 version as well." },
      ],
    },
    {
      id: "publish",
      title: "What must we publish?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "State law can differ on both points. Sign language videos and Easy Language texts come from specialist providers, so ask for quotes early." },
        { type: "h3", text: "What an accessibility statement should tell a reader" },
        {
          type: "list",
          items: [
            "Which website it covers and which standard was used",
            "How far the site meets the standard, and which parts do not",
            "Why these parts are not accessible, and where to find an alternative",
            "When and by whom the site was tested",
            "How to report a barrier, and where to complain if the answer does not help",
          ],
        },
        { type: "p", text: "The supplier can deliver the test results. The statement itself is yours, because your organisation answers for it." },
      ],
    },
    {
      id: "order",
      title: "What do we ask the supplier?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "It is also cheaper. A colour with too little contrast takes a minute to change in a draft. After launch, the same correction may touch every page and the printed material." },
        {
          type: "list",
          ordered: true,
          items: [
            "Which standard, version and level do you build to?",
            "Which tests do you do by hand, and which with a tool?",
            "What will the report contain?",
            "Who corrects defects, and at whose cost?",
          ],
        },
        { type: "p", text: "Automated tools find only some of the problems. A tool can tell you that an image has no alternative text. It cannot tell you that the text is wrong. A person has to use the site with a keyboard and a screen reader." },
      ],
    },
    {
      id: "daily-work",
      title: "How does the site stay accessible?",
      body: [
        { type: "p", text: "Every new item can add a barrier. These habits prevent many of them:" },
        {
          type: "list",
          items: [
            "Write alternative texts for images that carry information, above all for charts.",
            "Use headings for structure and in the right order.",
            "Write link texts that make sense alone. “Annual report 2026” is better than “here”.",
            "Add captions to videos.",
            "Publish results as web pages first. A PDF file needs its own accessibility work.",
          ],
        },
        { type: "p", text: "Train everyone who edits the site, and repeat it when people change." },
      ],
    },
    {
      id: "eaa",
      title: "Does the European Accessibility Act matter here?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "A website that only informs about research is a different case from an online shop. If your site sells tickets, books or courses to consumers, ask your legal office about this law too." },
      ],
    },
    {
      id: "checklist",
      title: "Checklist",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Name the organisation that operates the website.",
            "Ask your legal office in writing whether it is covered, and by which law.",
            "Put the standard, its version and the tests in your specification.",
            "Reserve money for sign language and Easy Language if you need them.",
            "Decide who updates the statement.",
          ],
        },
        { type: "p", text: [{ label: "What to put in a research website specification", href: "/guides/website-specification" }] },
        { type: "note", text: legalDisclaimer },
      ],
    },
  ],
  sources: [
    ...legal.wcagLegalVersion.sources,
    ...legal.wcagNext.sources,
    ...legal.whoIsCovered.sources,
    ...legal.ngoExclusion.sources,
    ...legal.signLanguage.sources,
    ...legal.bfsg.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "How we handle accessibility",
    text: "Standard, tests, report and limits, written for your accessibility office.",
    link: { label: "Our answers on accessibility", href: "/procurement#accessibility" },
  },
};
