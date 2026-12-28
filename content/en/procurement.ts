import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "./types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Research website supplier: procurement, data protection",
  description: "Supplier details, prices, hosting, personal data, processor contract, accessibility, updates, ownership and exit. One page to forward or print.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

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
        short: `${company.legalName} (osaühing), an Estonian private limited company. Interface Lab is its brand name.`,
        facts: [
          { label: "Register", value: `${company.registerName}, no. ${company.registerNumber}` },
          { label: "Registered on", value: company.registeredOn },
          { label: "Address", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Represented by", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Email", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Who does the work?",
        short: "Our own team designs, builds and tests. When a job needs one more specialist, we bring one in. The offer names your contact, who is responsible for what, and any subcontractor.",
        answer: [
          { type: "p", text: `You contract only with ${company.legalName}. We check the specialist's work and are responsible for it as for our own.` },
          { type: "p", text: "The responsibilities in the offer cover design, development and accessibility testing." },
        ],
      },
      {
        id: "references",
        question: "What references do you have?",
        short:
          project?.texts.referencesShort ??
          "We cannot disclose client names. Our past work is in publicly funded research: website design and development, an editing system and presentation material.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "The work included:" },
          {
            type: "list",
            items: [
              "Website design and development",
              "Code on GitHub with its version history, deployment through Vercel",
              "Sanity as the editing system, set up for the people who edit",
              "Presentation booklet, with a template",
            ],
          },
          { type: "p", text: `The company was registered on ${company.registeredOn}. We cannot show turnover for earlier years, and we advertise no certificates. If your procedure requires either, we do not qualify.` },
        ],
      },
      {
        id: "insurance",
        question: "Are you insured?",
        short: `No. ${company.legalName} currently has no business liability insurance. If you require it, tell us before the offer.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Prices and payment",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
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
          { type: "p", text: ["The offer states a fixed price, with design and build as separate lines. Included, in the amounts the offer states: writing and translation, moving old content, accessible PDFs and our accessibility audit. Not included: photos, video, paid images and fonts, German Sign Language and Easy Language, legal texts, and hosting, domain and licence fees. ", { label: "Compare the three offers", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Can you also build an app?",
        short: "Yes, for Android and iOS, if your website project needs one. We quote it separately.",
        answer: [
          { type: "p", text: "Many projects need only a good website. An app can make sense for work without a connection, for sensors or for regular tasks for participants." },
          { type: "p", text: "The accounts at Apple and Google should belong to your organisation, not to us. Apple charges $99 a year and Google $25 once. Apple can waive its fee for some public, educational and nonprofit organisations. Each store decides itself whether it accepts an app." },
          { type: "p", text: "Public bodies must generally make their apps accessible too, and publish a separate accessibility statement. Our offer for the app says how we test it." },
          { type: "p", text: "An app can collect personal data, and push messages usually pass through Apple or Google. Involve your data protection officer early." },
          { type: "p", text: "Both stores raise their technical requirements regularly. Plan for updates after launch, and decide what happens to the app when the project ends. Our maintenance plans cover websites. We agree the care of an app separately." },
        ],
      },
      {
        id: "vat",
        question: "Is VAT included?",
        short: `No. All prices are net. ${company.legalName} currently has no VAT ID.`,
        answer: [
          { type: "p", text: "The offer shows how VAT is handled for your organisation and country." },
        ],
      },
      {
        id: "payment",
        question: "When do we pay?",
        short: "Public bodies and grant-funded projects pay after accepting each deliverable. Private organisations pay 70% before launch, including a deposit.",
        answer: [
          { type: "p", text: "For public bodies and grant-funded projects: 40% for the design, 40% for the build and 20% after launch." },
          { type: "p", text: "For private organisations: 30% with the order, 40% when they approve the design and 30% at launch." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "How long does it take?",
        short: "The written offer contains a timeline built around your launch date.",
        answer: [
          { type: "p", text: "Two things move it most: when your texts and images arrive, and how fast your partners approve." },
        ],
      },
      {
        id: "scope-changes",
        question: "What if the scope changes?",
        short: `We quote changes in writing first, at ${prices.hourly} an hour net. Without your written approval, scope and price stand.`,
      },
      {
        id: "defects",
        question: "What if the result does not match the offer?",
        short: "Interface Lab corrects its own defects at no cost, for at least 30 days after launch.",
        answer: [
          { type: "p", text: "The offer states the exact period. It also contains the acceptance criteria that both sides test against. Your statutory rights are not affected." },
        ],
      },
      {
        id: "cancellation",
        question: "Can we cancel during the project?",
        short: "Yes. The cost depends on the stage, and on your payment plan.",
        answer: [
          { type: "p", text: `Public bodies and grant-funded projects pay for accepted deliverables, and for the hours already worked on the next one at ${prices.hourly} per hour.` },
          { type: "p", text: `Other private organisations that cancel before they approve the design lose the 30% deposit. We invoice nothing more. After approval, we invoice all hours worked since the order at ${prices.hourly} per hour and deduct everything you have paid, including the deposit. In total, you never pay more than the agreed price.` },
          { type: "p", text: `Example: a Project site costs ${prices.project} net, and you paid a deposit of €1,350. You cancel after approving the design, before the second payment. We have worked 40 hours, which is €3,400. We deduct the €1,350, and you pay €2,050.` },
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
        short: "On the servers of a host we choose with you. If the website must stay in the EU, we use a European host.",
        answer: [
          { type: "p", text: "Without an EU requirement, Cloudflare is a strong option. It protects against overload attacks and encrypts every connection. It delivers pages from data centres in more than 300 cities, so they load fast for partners in other countries. It is certified to ISO 27001. Cloudflare is a US company, and data can be processed outside the EU." },
          { type: "p", text: "If your rules require hosting in the EU, we use a European provider with its data centre in the EU, or your own servers. The offer names the provider and the location, so you know both before you sign." },
          { type: "p", text: "This covers the host. The editing system, the code backup and the AI tool can process data outside the EU. If your rules exclude that, tell us before the offer, so we can check other options." },
          { type: "p", text: "The hosting account and the domain are in your name: we set them up and you accept the contract. The website runs there. GitHub only keeps a backup of the code." },
        ],
      },
      {
        id: "subprocessors",
        question: "Who else processes data?",
        short: "The host and the editing system we choose with you, GitHub as a backup of the code, and Anthropic for AI help with texts. The offer names them all.",
        answer: [
          { type: "p", text: "This is the usual setup for a Project site or Institute site. The offer lists the providers for your site." },
          {
            type: "table",
            caption: "Usual providers",
            head: ["Service", "Company", "Data location"],
            rows: [
              ["Website and server logs", "Chosen with you", "Stated in the offer, in the EU if you require it"],
              ["Editing system (CMS)", "Chosen with you, for example Sanity US Inc., USA", "With Sanity: Belgium (primary) and USA, with cached copies in other countries"],
              ["Backup and version history of the code", "GitHub, Inc., USA", "USA and other countries"],
              ["AI help with research and texts (Claude)", "Anthropic, USA or Ireland, depending on the contract", "Stated in the offer"],
              ["Monthly content export, with a maintenance plan", "Stated in the offer", "EU"],
            ],
          },
          { type: "p", text: "GitHub keeps a backup of the code with every earlier version, and our team works on it there. It receives no data about your visitors. It stores the names and email addresses of the people who work on the code, and any texts that are part of it. The offer states whose GitHub account is used and which contract applies." },
          { type: "p", text: "Sanity is one option for the editing system. We can also use another one, or build one for your project. The choice can change the price, and the offer names it." },
          { type: "p", text: "If you choose Sanity, its standard terms name Sanity US Inc., San Francisco, as the contract partner. Sanity states that its content database currently runs in Belgium, on Google Cloud. It also lists the United States as a processing location, and some providers it uses are in the US. Its processor contract includes the EU standard contractual clauses." },
          { type: "p", text: "Sanity holds the website content, including any names or photos you publish, and the accounts of your editors. On a standard site, visitors do not connect to Sanity: content, images and files are copied to your host when the site is built. If your site needs a direct connection, the offer says so." },
          { type: "p", text: ["You own the Sanity account and accept its contract. ", { label: "Sanity's list of subprocessors", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "A standard site involves this personal data:" },
          {
            type: "table",
            caption: "Personal data in a standard Project site or Institute site",
            head: ["Data", "Purpose", "Recipient"],
            rows: [
              ["IP address and time of access", "Delivery and security", "Host"],
              ["Contact form entries", "Answering the enquiry", "Host, a mail service if one is needed, then your mailbox"],
              ["Names, photos and contacts you publish", "Your website content", "Editing system, host, and Anthropic if AI is used on texts that contain them"],
              ["Names, emails and IP addresses of editors", "Login to the editing system", "Editing system"],
            ],
          },
          { type: "p", text: "A Platform can process more. We list those data fields with you before the design starts." },
        ],
      },
      {
        id: "ai",
        question: "Do you use AI?",
        short: "Yes. We use Claude, from the US company Anthropic, to research and draft faster. Our team directs it and reviews every text.",
        answer: [
          { type: "p", text: "We set the direction, check the facts against their sources and edit the wording. Nothing goes online until you approve it." },
          { type: "p", text: "The offer states which contract applies and where the data is processed. If you do not want AI used on your texts, tell us before the offer. This can change the price." },
        ],
      },
      {
        id: "processor-contract",
        question: "Is there a processor contract (AV-Vertrag)?",
        short: "Yes. Interface Lab signs one before it accesses personal data for you. You can send us your own template.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Accounts with outside providers, such as the host, are in your name. You accept their standard processor contracts yourself, online." },
        ],
      },
      {
        id: "cookies",
        question: "Does the website need a cookie banner?",
        short: "Not as we deliver it by default: no analytics, no embedded videos or maps, no fonts from other addresses.",
        answer: [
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
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "The level is the same in every offer." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "How do you test, and what do we receive?",
        short: "We test by hand and with a tool, and give you a written report. It is our own audit, not an independent one.",
        answer: [
          { type: "p", text: "We test every type of page with the keyboard, with a screen reader, at 400% zoom, for contrast and with an automated checker." },
          { type: "p", text: "The report gives the date, the pages, the method and the open points. You can use it for your accessibility statement." },
          { type: "p", text: "Our audit is included in every offer. If you need one by an independent body, it is a separate item." },
          { type: "p", text: ["We have not yet tested our own website with a real screen reader. Its ", { label: "accessibility statement", href: "/accessibility" }, " lists all open points."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "What remains our responsibility?",
        short: "You publish the accessibility statement and answer for the content you add later.",
        answer: [
          { type: "p", text: "New images, tables and PDF files can create new barriers. Our training covers this." },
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
        short: "Interface Lab, until 30 days after launch. Then you choose: a maintenance plan, your IT department or single orders.",
        answer: [
          { type: "p", text: `Your IT department would work with our written instructions. Single orders cost ${prices.hourly} per hour, and nobody watches the site between them.` },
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
        short: "The host backs up the website, as stated in the offer. GitHub keeps the code. The content in the editing system needs its own export.",
        answer: [
          { type: "p", text: "The offer states how often the host makes backups and how long it keeps them. GitHub keeps every earlier version of the code, but not the content of the editing system." },
          { type: "p", text: "Our maintenance plans include a monthly export of your content, and the last twelve exports are kept in the EU. Without a plan, your team has to export the content itself, unless the offer states another backup." },
        ],
      },
      {
        id: "incidents",
        question: "What happens in a security incident?",
        short: "We email you without undue delay when we learn of an incident that affects your website or its data.",
        answer: [
          { type: "p", text: "We tell you what we know, what we are doing and what you have to decide. The processor contract contains the details." },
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
        short: "You do: with the final payment, we transfer the rights to what we make for you, as far as the law allows. Some parts, such as open-source software, keep their own terms.",
        answer: [
          { type: "p", text: `Until the final payment, the work belongs to ${company.legalName}. You may use the website from launch.` },
          { type: "p", text: "Purchased fonts or images also keep their own terms, and so does the editing system if it is a rented service. The offer lists these parts." },
        ],
      },
      {
        id: "handover",
        question: "What do we receive?",
        short: "Code, design files, accounts, instructions, the accessibility report and a training session. Another supplier can continue with them.",
        answer: [
          { type: "p", text: "The source code comes with its change history. The accounts for hosting, domain and any rented editing system are in your name. If we build the editing system, you receive its code. The instructions are written, and cover editing and updating the site. The training is for your editors." },
        ],
      },
      {
        id: "continuity",
        question: "What if Interface Lab stops working?",
        short: "Your website does not run on our servers. Hosting and domain are in your name, and another developer can continue.",
        answer: [
          { type: "p", text: "You receive the code and the instructions at handover, and the content can be exported from the editing system. We choose the technology for each project, for example Next.js or Astro. The offer names it, so another developer knows what to expect." },
          { type: "p", text: "The same applies if you want to leave us. You remove our access and need no permission from us." },
          { type: "p", text: "We are a young company, so this question is fair. Complete the handover at launch, even if you book maintenance with us." },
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
        short: "A written offer, after the first call. Our company details are public in the Estonian commercial register.",
        answer: [
          { type: "p", text: [`Look for number ${company.registerNumber} in the register. Also public: `, links.legalNotice, ", ", links.privacy, " and the ", { label: "accessibility statement", href: "/accessibility" }, " of this website."] },
        ],
      },
      {
        id: "missing-question",
        question: "Is your question missing?",
        short: ["Write to ", links.email, " or send your own checklist. We fill it in, including the points we do not meet."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "For procurement and data protection",
  lead: "If a colleague wants to order a website from us, here are answers for purchasing, data protection, IT and accessibility.",
  companyLine: `${company.legalName}, register no. ${company.registerNumber}`,
  updated: "2026-12-28",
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
