import type { Meta, Section } from "./types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Privacy",
  description: "This website sets no cookies and uses no analytics. What the host and our mailbox process, on which legal basis, and your rights.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "In short",
    body: [
      {
        type: "list",
        items: [
          "This website sets no cookies and stores nothing on your device.",
          "It uses no analytics and loads nothing from other companies' websites.",
          "The host processes your IP address, because it cannot deliver a page without it.",
          "If you write to us, we use what you send to answer you.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Who is responsible",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, represented by ${company.representative}. Email: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "When you visit this website",
    body: [
      { type: "p", text: "Your browser sends technical data to the server: your IP address, the date and time, the page requested, and the type of browser and operating system. The host needs this data to deliver the page and to detect attacks." },
      { type: "p", text: "The legal basis is our legitimate interest in a working and secure website, Article 6(1)(f) GDPR." },
      { type: "p", text: ["This website is hosted by Cloudflare, Inc., 101 Townsend St., San Francisco, USA. Cloudflare delivers each page from one of its data centres, usually one near you. Your data can therefore be processed outside the European Economic Area, including in the USA. A processor contract is part of Cloudflare's terms. For transfers to the USA it relies on the EU-U.S. Data Privacy Framework, and on the EU standard contractual clauses if that framework does not apply. ", { label: "Cloudflare's processor contract", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "We keep no server logs of our own. Cloudflare shows us totals, such as the number of requests and the countries they come from." },
    ],
  },
  {
    id: "form",
    title: "When you use the contact form",
    body: [
      { type: "p", text: "The form works only in your browser. It puts your entries into an email and opens your mail program. We receive nothing until you send that email yourself." },
    ],
  },
  {
    id: "email",
    title: "When you send us an email",
    body: [
      { type: "p", text: "We process your address, your name and your message to answer you and, if you wish, to prepare an offer. Our mail provider processes these messages for us." },
      { type: "p", text: ["Our mail provider is Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Cyprus. A processor contract is part of its terms. Hostinger uses other companies for its services. If data leaves the European Economic Area, the contract applies the EU standard contractual clauses. ", { label: "Hostinger's processor contract", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "The legal basis is Article 6(1)(b) GDPR if your message concerns a contract or an offer. Otherwise it is our legitimate interest in answering you, Article 6(1)(f) GDPR." },
      { type: "p", text: "We delete enquiries when they are settled and no law requires us to keep them. Contracts and invoices are kept for the periods set by law." },
    ],
  },
  {
    id: "links",
    title: "Links to other websites",
    body: [
      { type: "p", text: "Other websites receive data only when you follow a link to them. Their own privacy rules then apply." },
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      { type: "p", text: "You can ask us for access to your data, for its correction or deletion, for restriction of processing and for a copy in a common format. You can object to processing that is based on our legitimate interest. An email is enough." },
      { type: "p", text: ["You can also complain to a supervisory authority, for example where you live. In Estonia this is the ", { label: "Data Protection Inspectorate (Andmekaitse Inspektsioon)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "You do not have to give us any data, but without a reply address we cannot answer. We make no automated decisions about you." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Privacy",
  lead: "What happens to your data when you read this website or write to us.",
  updated: "2026-12-28",
  /** Shown under "visit" while more than one language is live: scripts/visitor-language.mjs. */
  languageChoice: "When you open the home page, the server reads your browser language and your country to choose the language. It does not store them.",
  sections,
};
