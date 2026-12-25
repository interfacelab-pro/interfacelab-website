import type { Link } from "./types";

/**
 * "Undersong" is an invented research project. It shows what we can design.
 * No real institution, funder, person, publication or measurement appears in it.
 */
const label = "Sample design by Interface Lab. Not a client project.";

export const sample = {
  label,

  home: {
    id: "sample",
    title: "What your project could look like",
    text: "We invented a research project to show our design work. It has its own colours, type and data graphic, and nothing in it comes from our own brand.",
    link: { label: "How this sample was designed", href: "/work#sample" } satisfies Link,
    alt: "The sample website Undersong, an invented project that listens to rivers. Its home page has a large question in dark red serif type on a peach background, above a graphic of thirty stacked sound curves for one day and night. On larger screens a results page with a circular 24-hour graphic stands beside it.",
  },

  work: {
    id: "sample",
    title: "Undersong, a\u00a0sample design",
    text: "Our client's website is not public yet, so we designed one for a project that does not exist: a team that records rivers under water, day and night.",
    decisions: [
      { title: "The data is the picture", text: "Each line is a slice of one day of sound. The drawing replaces the usual stock photo, and it can be drawn again from new data." },
      { title: "One colour pair", text: "Dark red on peach stays readable, survives a partner's slide deck and looks like no institute's blue." },
      { title: "Results come first", text: "Articles, data and methods share one list. A reviewer finds the file without knowing who wrote it." },
    ],
    alt: "Close view of the sample identity Undersong: the name in dark red serif type above stacked sound curves on peach, then the results page, with a circular 24-hour graphic beside a list of publications.",
  },

  pricing: {
    title: "A Project site, as a sample",
    text: "A results page from an invented project. Your page types and your main graphic are designed for your subject.",
    alt: "Part of the sample website Undersong: a results page with a list of articles, data and methods. On larger screens a circular 24-hour graphic stands beside the list.",
  },

  /** Text inside the sample website. All of it is invented. */
  site: {
    name: "Undersong",
    nav: ["Rivers", "Listen", "Results", "People"],
    languages: ["EN", "DE"],
    question: "What does a river say at night?",
    intro: "We lower microphones into rivers and leave them there for a day and a night. Then we work out who was talking.",
    listen: "Listen to one night",
    hours: ["Noon", "Midnight", "Noon"],
    low: "Low sounds",
    high: "High sounds",
    results: "Results",
    filters: ["All", "Articles", "Data", "Methods"],
    clockTitle: "Who is heard, and when",
    clockHours: ["Midnight", "Morning", "Noon", "Evening"],
    voices: ["Insects", "Water plants", "Moving gravel"],
    note: "Invented data",
    entries: [
      { type: "Article", title: "Insects that call under water after dusk", files: "PDF, data" },
      { type: "Data", title: "One day and one night in a slow river", files: "Audio, table" },
      { type: "Methods", title: "Recording a river without disturbing it", files: "PDF" },
      { type: "Article", title: "Telling gravel from rain in long recordings", files: "PDF, code" },
      { type: "Article", title: "Oxygen bubbles as a source of sound", files: "PDF, data" },
    ],
  },
};

/** One sheet per service on /services. All content is a sample. */
export const artefacts = {
  tag: "Sample",
  design: {
    title: "Page structure",
    home: "Home",
    branches: [
      { name: "Project", type: "B", pages: [["Aims", "C"], ["Methods", "C"], ["Partners", "B"]] },
      { name: "Results", type: "B", pages: [["Publication", "C"], ["Data set", "C"]] },
      { name: "News", type: "B", pages: [["News item", "C"], ["Event", "C"]] },
      { name: "People", type: "B", pages: [["Person", "D"]] },
      { name: "Contact", type: "C", pages: [] },
    ] as { name: string; type: string; pages: [string, string][] }[],
    types: [
      { key: "A", name: "Home" },
      { key: "B", name: "Overview" },
      { key: "C", name: "Text page" },
      { key: "D", name: "Profile" },
    ],
    caption: "Fourteen pages, four layouts to design.",
    alt: "Sample page structure of a project website: a home page, five main sections and eight pages below them, each marked with one of four layouts.",
  },
  build: {
    title: "News item",
    state: "Draft",
    languages: ["English", "German"],
    fields: {
      title: ["Title", "Field work starts on the river"],
      date: ["Date", "14 April"],
      image: ["Image", "microphone-riverbank.jpg"],
      alt: ["Describe the image", "Two researchers lower a microphone from a bridge."],
      text: ["Text", "The team starts recording this week. The first sounds will be online in summer."],
    },
    help: "Read aloud to people who cannot see the image.",
    actions: ["Preview", "Publish"],
    caption: "What an editor sees. The layout is not in the form, so nobody can break it.",
    alt: "Sample editing form for a news item, with fields for title, date, image, image description and text, a language switch, and buttons for preview and publish.",
  },
  accessibility: {
    title: "Accessibility test report",
    page: "Page type: news item",
    columns: ["Check", "Finding", "State"],
    rows: [
      ["Keyboard", "All links and buttons can be reached. The order is logical.", "Passed"],
      ["Screen reader", "Headings and image descriptions are read correctly.", "Passed"],
      ["400% zoom", "The date overlaps the title below 340 pixels.", "Open"],
      ["Contrast", "Text on the photo is too light in the gallery.", "Open"],
    ],
    next: "Open points: who fixes them, and by when, is on page 4.",
    caption: "Excerpt from a report with invented findings. Open points stay in it.",
    alt: "Excerpt from a sample accessibility report for one page type: keyboard and screen reader passed, zoom and contrast have open points.",
  },
  maintenance: {
    title: "Yearly maintenance report",
    rounds: [
      ["January", "Updates installed, main pages tested"],
      ["April", "Updates installed, main pages tested"],
      ["July", "Updates installed, form repaired"],
      ["October", "Updates installed, main pages tested"],
    ],
    facts: [
      ["Restore test", "Content restored from the June export"],
      ["Still to do", "Renew the domain before March"],
    ],
    caption: "Four rounds of updates on one page. All entries are invented.",
    alt: "Sample yearly maintenance report with four rounds of updates, a restore test and one task still to do.",
  },
  migration: {
    title: "Redirect list",
    columns: ["Old address", "New address"],
    rows: [
      ["/index.php?id=214", "/results/"],
      ["/index.php?id=87&L=1", "/en/people/"],
      ["/files/final_report_v3.pdf", "/results/final-report/"],
      ["/news/2021/04/start.html", "/news/field-work-starts/"],
      ["/partner-old/", "/project/partners/"],
      ["/intranet/", "Removed, as agreed"],
    ],
    caption: "A link printed in a paper years ago still opens the right page.",
    alt: "Sample redirect list: five old addresses with the new address for each, and one page removed as agreed.",
  },
};
