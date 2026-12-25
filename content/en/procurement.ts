import type { Meta, ProcurementQuestion } from "./types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "For procurement and data protection",
  description: "Supplier details, prices, hosting, personal data, processor contract, accessibility, updates, ownership and exit. One page to forward or print.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

/** Short versions used by the hero sheet on the home page. */
export const procurementShort = {
  supplier: {
    question: "Who would we contract with?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. Register no. ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "What does it cost?",
    answer: `A Project site starts at ${prices.project}, an Institute site at ${prices.institute}, a Platform at ${prices.platform}. All net of VAT.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Which accessibility standard do you work to?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Supplier",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        answer: [
          { type: "p", text: `You would contract with ${company.legalName}, an Estonian private limited company. Interface Lab is its brand name.` },
          {
            type: "facts",
            items: [
              { label: "Legal form", value: company.legalForm },
              { label: "Register", value: `${company.registerName}, no. ${company.registerNumber}` },
              { label: "Registered on", value: company.registeredOn },
              { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
              { label: "Represented by", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
              { label: "Email", value: company.email },
            ],
          },
        ],
      },
      {
        id: "team",
        question: "Who does the work?",
        answer: [
          { type: "p", text: "Interface Lab names one contact person for your project in the offer. The offer also says who is responsible for design, development and accessibility testing, and whether a subcontractor takes part." },
          { type: "p", text: `Four people: ${company.representative} (${company.representativeRole.toLowerCase()}), Ahmed (Solution Architect), Saad (AI Expert) and Waleed (Industrial Design Expert).` },
        ],
      },
      {
        id: "references",
        question: "What references do you have?",
        answer: [
          { type: "p", text: "Interface Lab has one research client, an organisation in Germany. That project is in progress, so there is no completed reference yet, and we do not name the client." },
          { type: "p", text: `The company was registered on ${company.registeredOn}. We cannot show turnover for earlier years, and we advertise no certificates. If your procedure requires either, we do not qualify.` },
        ],
      },
      { id: "insurance", question: "Are you insured?", answer: [{ type: "p", text: `No. ${company.legalName} currently has no business liability insurance. If your rules require it, please tell us before we write the offer.` }] },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Prices and payment",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        answer: [
          { type: "p", text: procurementShort.prices.answer },
          {
            type: "table",
            caption: "Other prices, net of VAT",
            head: ["Item", "Price"],
            rows: [
              ["Technical review of an existing site", prices.review],
              ["Work outside the agreed scope", `${prices.hourly} per hour`],
              ["Maintenance, Care", `${prices.careMonth} per month (${prices.careYear} per year)`],
              ["Maintenance, Care Plus", `from ${prices.carePlusMonth} per month (from ${prices.carePlusYear} per year)`],
            ],
          },
          { type: "p", text: ["The offer states a fixed price, with design and build as separate lines, and lists what is excluded. ", { label: "Compare the three offers", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "vat",
        question: "Is VAT included?",
        answer: [
          { type: "p", text: `No. All prices of ${company.legalName} are net. The offer shows how VAT is handled for your organisation and country.` },
          { type: "p", text: `${company.legalName} currently has no VAT ID.` },
        ],
      },
      {
        id: "payment",
        question: "When do we pay?",
        answer: [
          { type: "p", text: "Public bodies and grant-funded projects pay after they accept each deliverable: 40% for the design, 40% for the build and 20% after launch." },
          { type: "p", text: "Private organisations pay 30% with the order, 40% when they approve the design and 30% at launch." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "scope-changes",
        question: "What if the scope changes?",
        answer: [
          { type: "p", text: `Interface Lab quotes every change in writing before starting on it. The rate is ${prices.hourly} per hour, net. Without your written approval the original scope and price stay in force.` },
        ],
      },
      {
        id: "defects",
        question: "What if the result does not match the offer?",
        answer: [
          { type: "p", text: "Interface Lab corrects its own defects at no cost. The offer contains the acceptance criteria that both sides test against. It also states how long corrections are free after launch, with a minimum of 30 days. Your statutory rights are not affected." },
        ],
      },
      {
        id: "cancellation",
        question: "Can we cancel during the project?",
        answer: [
          { type: "p", text: `Yes. Public bodies pay for accepted deliverables and for the hours already worked on the next one, at ${prices.hourly} per hour.` },
          { type: "p", text: `For private organisations it depends on the stage. Before you approve the design, we keep the 30% deposit and invoice nothing more. After you approve it, we invoice all hours worked since the order at ${prices.hourly} per hour and deduct everything you have paid, including the 30% deposit.` },
          { type: "p", text: "Example: a Project site costs €4,500 net, and you paid a deposit of €1,350. You cancel after approving the design, before the second payment. We have worked 40 hours, which is €3,400. We deduct the €1,350, and you pay €2,050." },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hosting and personal data",
    questions: [
      {
        id: "hosting",
        question: "Where is the website hosted?",
        answer: [
          { type: "p", text: "A Project site or Institute site runs by default in your own account with Hetzner Online GmbH, a German company, in its data centre in Nuremberg. Interface Lab sets up the account and you accept the contract. Backups stay in the EU. Hetzner's data centre operation is certified to ISO 27001." },
          { type: "p", text: "Alternatives are mittwald, also in Germany, or your own servers. A Platform can need a different kind of hosting, so there the offer names the host. In every case you know the provider and the location before you sign." },
          { type: "p", text: "The domain is in your name too. The editing system is a separate service from a US company, described in the next answer." },
        ],
      },
      {
        id: "subprocessors",
        question: "Who else processes data?",
        answer: [
          { type: "p", text: "These are the providers Interface Lab uses by default for a Project site or Institute site. The offer lists those for your site." },
          {
            type: "table",
            caption: "Default providers",
            head: ["Service", "Company", "Data location"],
            rows: [
              ["Website, server logs and backups", "Hetzner Online GmbH, Germany", "Nuremberg, backups in the EU"],
              ["The same, as an alternative", "Mittwald CM Service GmbH & Co. KG, Germany", "Germany"],
              ["Editing system (CMS)", "Sanity US Inc., USA", "Belgium (primary) and USA, with cached copies in other countries"],
              ["Source code and build of the website", "GitHub, Inc., USA", "USA"],
            ],
          },
          { type: "p", text: "Editors manage content in Sanity. For online subscriptions the contracting company is Sanity US Inc., San Francisco. Sanity states that its content database currently runs in Belgium, on Google Cloud. It also lists the United States as a processing location, and some providers it uses are in the US. Its processor contract includes the EU standard contractual clauses." },
          { type: "p", text: "Sanity holds the website content, including any names or photos you publish, and the accounts of your editors. Visitors to your website do not connect to Sanity. We build it this way: the content is fetched when the site is built, and pages, images and files come from your own host." },
          { type: "p", text: ["You own the Sanity account and accept its contract. If your data protection officer does not accept Sanity, we propose another CMS in the offer. This can change the price. ", { label: "Sanity's list of subprocessors", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "GitHub receives the website code and the published content. It receives no data about your visitors. The offer states whose GitHub account is used and which contract applies." },
          { type: "p", text: "A standard site involves this personal data:" },
          {
            type: "table",
            caption: "Personal data in a standard Project site or Institute site",
            head: ["Data", "Purpose", "Recipient"],
            rows: [
              ["IP address and time of access", "Delivery and security", "Host"],
              ["Contact form entries", "Answering the enquiry", "Host, then your mailbox"],
              ["Names, photos and contacts you publish", "Your website content", "Sanity, GitHub and host"],
              ["Names, emails and IP addresses of editors", "Login to the editing system", "Sanity"],
            ],
          },
          { type: "p", text: "A Platform can process more. We list those data fields with you before the design starts." },
        ],
      },
      {
        id: "processor-contract",
        question: "Is there a processor contract (AV-Vertrag)?",
        answer: [
          { type: "p", text: "Yes. Interface Lab signs one before it gets access to personal data that it processes for you. You can send us your own template for this contract." },
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "The accounts with Hetzner and Sanity are in your name, so you accept their standard processor contracts yourself, online. Hetzner does not sign custom versions." },
        ],
      },
      {
        id: "cookies",
        question: "Does the website need a cookie banner?",
        answer: [
          { type: "p", text: "Not as Interface Lab delivers it by default. There is no analytics tool and no embedded video or map, and fonts load from the same address as the page." },
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "If you ask for a service that needs consent, we tell you before we build it in, so your data protection officer can decide." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        answer: [
          { type: "p", text: `${legal.wcagReference.text} The level is the same in every offer.` },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "How do you test, and what do we receive?",
        answer: [
          { type: "p", text: "Interface Lab tests every type of page with the keyboard, with a screen reader, at 400% zoom, for contrast and with an automated checker." },
          { type: "p", text: "You receive a written report with the date, the pages, the method and the open points. You can use it for your accessibility statement." },
          { type: "p", text: "We test our own work. An independent audit is a separate item in the offer if you need one." },
          { type: "p", text: ["For our own website, see the ", { label: "accessibility statement", href: "/accessibility" }, "."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "What remains our responsibility?",
        answer: [
          { type: "p", text: "Your organisation publishes the accessibility statement and answers for the content it adds later. New images, tables and PDF files can create new barriers. Our training covers this." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Our price does not include these explanations. ", { label: "Which accessibility rules apply", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security and maintenance",
    questions: [
      {
        id: "updates",
        question: "Who installs updates?",
        answer: [
          { type: "p", text: "Interface Lab does, until 30 days after launch. After that you choose:" },
          {
            type: "list",
            items: [
              "one of our two maintenance plans, described below",
              "your IT department, with our written instructions",
              `single orders at ${prices.hourly} per hour, in which case nobody watches the site between orders`,
            ],
          },
          { type: "p", text: "Please name a responsible person before launch. A site without updates becomes a security risk." },
          {
            type: "table",
            caption: "Maintenance plans, net of VAT",
            head: ["Item", care.name, carePlus.name],
            rows: [
              ["Price", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Updates", "Four rounds a year, plus critical security fixes", "Every month, plus critical security fixes"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Extra work", `${prices.hourly} an hour, agreed in writing first`, `${prices.hourly} an hour, agreed in writing first`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "What each plan includes", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Who keeps backups?",
        answer: [
          { type: "p", text: "On the default setup, Hetzner backs up the website every day and keeps each backup for 14 days. With another host, the offer states the rules. The source code is stored separately, with its full history." },
          { type: "p", text: "Hetzner's backups do not contain the content database in Sanity. Our maintenance plans include a monthly export of your content, and the last twelve exports are kept in the EU. Without a plan, your team has to export the content itself." },
        ],
      },
      {
        id: "incidents",
        question: "What happens in a security incident?",
        answer: [
          { type: "p", text: "Interface Lab informs you by email without undue delay when it learns of an incident that affects your website or its data. We tell you what we know, what we are doing and what you have to decide. The processor contract contains the details." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Ownership and handover",
    questions: [
      {
        id: "rights",
        question: "Who owns the code and the design?",
        answer: [
          { type: "p", text: `You do, from the final payment. Until then the work belongs to ${company.legalName}.` },
          { type: "p", text: "Some parts keep their own terms: open-source software, purchased fonts or images, and the editing system if it is a rented service. The offer lists them." },
        ],
      },
      {
        id: "handover",
        question: "What do we receive?",
        answer: [
          { type: "p", text: "Interface Lab hands over everything another supplier needs to continue:" },
          {
            type: "list",
            items: [
              "source code with its change history",
              "design files",
              "accounts for hosting, domain and editing system, in your name",
              "written instructions for editing and updating the site",
              "the accessibility report",
              "a training session for your editors",
            ],
          },
        ],
      },
      {
        id: "continuity",
        question: "What if you stop working with us?",
        answer: [
          { type: "p", text: "Your website stays online if Interface Lab stops, because hosting and domain run in your name. The Sanity account is yours too, and its content can be exported. A developer can continue with the code and the instructions. We build with Next.js, a widely used open-source framework that runs on ordinary servers." },
          { type: "p", text: "The same applies if you want to leave us. You remove our access and need no permission from us." },
          { type: "p", text: "We are a small, young supplier, so this question is fair. Complete the handover at launch, even if you book maintenance with us." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documents",
    questions: [
      {
        id: "available-documents",
        question: "What can we request?",
        answer: [
          { type: "p", text: "Interface Lab sends you a written offer after the first call. You can check the company in the Estonian commercial register under the number above." },
          { type: "p", text: ["Also public: ", links.legalNotice, ", ", links.privacy, " and the ", { label: "accessibility statement", href: "/accessibility" }, " of this website."] },
        ],
      },
      {
        id: "missing-question",
        question: "Is your question missing?",
        answer: [
          { type: "p", text: ["Send it to ", links.email, ", or send us your own form or checklist. We fill it in and tell you where we do not meet a point."] },
        ],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "For procurement and data protection",
  audience: "Information for purchasing, data protection, IT and accessibility offices",
  intro: "A colleague may have sent you this page because they want to order a website from us. You can print it for your file.",
  companyLine: `${company.legalName}, register no. ${company.registerNumber}`,
  updated: "2026-12-25",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: information for procurement and data protection",
      /** Add the canonical address after this sentence. */
      body: "This page answers questions on price, hosting, personal data, accessibility and handover for a website by Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Questions: ${company.email}`,
};
