import type { Meta } from "../en/types";
import { buttons, prices } from "./shared";

/** The home title is used as it is: lib/seo.ts adds no brand here. */
const meta: Meta = {
  title: "Siti web per progetti di ricerca | Interface Lab",
  description: `Siti web per progetti e istituti di ricerca, da ${prices.project} netti. Hosting, protezione dei dati e accessibilità in una pagina per l’ufficio acquisti.`,
  path: "/",
};

export const home = {
  meta,

  hero: {
    title: "Siti web per la ricerca con fondi pubblici",
    lead: "Interface Lab cura design e realizzazione di siti per progetti e istituti, e risponde alle domande di chi si occupa di acquisti e protezione dei dati.",
    price: `Da ${prices.project}, IVA esclusa`,
    action: buttons.seePrices,
    secondary: buttons.procurement,
    /** The titles printed on the sheets. The same words stand in content/pictures.json. */
    pictureAlt: "Sei documenti di Interface Lab: offerta, trattamento dei dati, realizzazione, rapporto settimanale, rapporto di accessibilità e istruzioni.",
  },

  checks: {
    id: "checks",
    /** The heading keeps the anchor of a section that was merged into this one. */
    titleId: "who",
    title: "Avete una data di messa online, e tre uffici che possono bloccarla.",
    /** Under the artwork. True only while /procurement is the longest page: npm run sheets:check */
    artwork: "Ogni foglio è una pagina di questo sito. Il più lungo, in blu, risponde ai vostri tre uffici.",
    items: [
      {
        office: "Acquisti",
        question: "Da chi acquistiamo?",
        href: "/procurement#supplier",
        answer: "Da una società estone, a un prezzo fisso messo per iscritto.",
      },
      {
        office: "Protezione dei dati",
        question: "Dove vanno i dati?",
        href: "/procurement#data-protection",
        answer: "Al fornitore di hosting e al CMS che scegliamo con voi. L’offerta indica dove. Per il supporto dell’IA, i testi vanno ad Anthropic, una società statunitense.",
      },
      {
        office: "Accessibilità",
        question: "Chi la verifica?",
        href: "/procurement#accessibility",
        answer: "Noi, a mano e con uno strumento automatico. Il rapporto va a voi.",
      },
    ],
    close: { label: "La pagina per l’ufficio acquisti", href: "/procurement" },
  },

  offers: {
    id: "offers",
    title: "Tre offerte, tre prezzi di partenza",
    items: [
      { name: "Sito di progetto", price: prices.project, text: "Un sito che il vostro team può aggiornare.", href: "/pricing#project-site" },
      { name: "Sito di istituto", price: prices.institute, text: "In più, un’identità visiva e altre lingue.", href: "/pricing#institute-site" },
      { name: "Piattaforma", price: prices.platform, text: "In più, un accesso riservato o una banca dati.", href: "/pricing#platform" },
    ],
    note: "Tutti i prezzi si intendono IVA esclusa. Possiamo aggiungere un’app per Android e iOS, con preventivo a parte.",
    link: buttons.costGuide,
  },

  process: {
    id: "process",
    title: "Cinque fasi, e il vostro contributo a ciascuna",
    steps: [
      { title: "Chiamata", fromYou: "Data di messa online, e chi approva", text: "30 minuti, gratuita." },
      { title: "Offerta", fromYou: "Una persona che decide", text: "prezzo fisso, prestazioni e criteri di accettazione, per iscritto." },
      { title: "Design", fromYou: "Un’unica raccolta di commenti", text: "ogni tipo di pagina, per telefono e computer. Vi chiediamo di raccogliere prima i commenti di tutti i partner." },
      { title: "Realizzazione", fromYou: "Testi o appunti, e immagini", text: "su un sito di anteprima riservato, con un breve rapporto ogni settimana." },
      { title: "Messa online", fromYou: "Un controllo finale", text: "verificate il sito in base ai criteri concordati e lo accettate. Noi consegniamo codice, accessi e istruzioni." },
    ],
    fold: "Che cosa facciamo in ogni fase",
    note: "Ogni offerta contiene un calendario. Dipende dai vostri contenuti e dalle vostre approvazioni.",
  },

  afterLaunch: {
    id: "after-launch",
    title: "Quattro documenti che restano a voi",
    /** `id` names the picture. The title is printed in it too: public/documents/. */
    documents: [
      { id: "offer", title: "Offerta", text: "Prima dell’ordine: prezzo fisso e prestazioni" },
      { id: "weekly-report", title: "Rapporto settimanale", text: "Ogni settimana: lavoro svolto e prossimi passi" },
      { id: "accessibility-report", title: "Rapporto di accessibilità", text: "Alla messa online, con i punti aperti" },
      { id: "instructions", title: "Istruzioni", text: "Alla messa online, per gestire il sito senza di noi" },
    ] as { id: "offer" | "weekly-report" | "accessibility-report" | "instructions"; title: string; text: string }[],
    text: "Il codice è vostro dopo il pagamento finale. Hosting e dominio sono a vostro nome.",
    link: { label: "E se Interface Lab cessa l’attività?", href: "/procurement#continuity" },
  },

  contact: {
    id: "contact",
    title: "Quando deve essere online?",
    action: buttons.contact,
  },
};
