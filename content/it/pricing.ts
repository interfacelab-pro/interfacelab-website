import type { Link, Meta, Question } from "../en/types";
import { buttons, links, maintenancePlans, officeHours, prices } from "./shared";

const meta: Meta = {
  title: "Prezzi dei siti web per la ricerca: da 4.500\u00a0€",
  description: "Sito di progetto da 4.500\u00a0€, Sito di istituto da 7.500\u00a0€, Piattaforma da 12.000\u00a0€, IVA esclusa. Che cosa è incluso, che cosa no e quando si paga.",
  path: "/pricing",
};

/** Same scope as `offers`. Only rows that differ. Every value is text, never a bare tick. */
const compareRows: { label: string; project: string; institute: string; platform: string }[] = [
  { label: "Lingue", project: "Una", institute: "Più di una", platform: "Più di una" },
  { label: "Identità visiva", project: "Con il vostro logo", institute: "Logo e linee guida del marchio", platform: "Linee guida estese e modelli" },
  { label: "Ottimizzazione per i motori di ricerca", project: "Di base", institute: "Estesa", platform: "Estesa" },
  { label: "Accesso riservato, banca dati o altri sistemi", project: "Non incluso", institute: "Non incluso", platform: "Come concordato" },
];

const questions: Question[] = [
  {
    id: "how-much",
    question: "Quanto costa il sito web di un progetto?",
    answer: [
      { type: "p", text: `Un Sito di progetto di Interface Lab parte da ${prices.project}, IVA esclusa. L’offerta scritta fissa il prezzo per le prestazioni concordate. Per una modifica successiva vi inviamo un preventivo prima di iniziare.` },
    ],
  },
  {
    id: "why-more-than-a-low-cost-site",
    question: "Perché non un sito da 700\u00a0€?",
    answer: [
      { type: "p", text: "Se un modello pronto è adatto ai vostri contenuti, sceglietelo. Un prezzo basso significa di solito un’impaginazione già fatta, che riempite voi." },
      { type: "p", text: "Il nostro prezzo comprende un design creato per il vostro progetto, test di accessibilità eseguiti a mano con un rapporto, una sessione di formazione per la vostra redazione e una consegna finale documentata per iscritto. Controllate se il preventivo più economico cita questi quattro punti." },
    ],
  },
  {
    id: "university-system",
    question: "Perché non il sistema della nostra università?",
    answer: [
      { type: "p", text: "Usatelo, se copre le vostre esigenze. Costa meno, e se ne occupa il vostro ufficio IT." },
      { type: "p", text: "Un sito separato ha senso quando più partner hanno bisogno di un indirizzo neutrale, quando al sistema manca una funzione necessaria o quando il sito deve durare più a lungo della partecipazione di un partner. Alcune università ammettono siti esterni solo in via eccezionale: chiedete prima." },
    ],
  },
  {
    id: "yearly-cost",
    question: "Quali sono i costi annuali?",
    answer: [
      { type: "p", text: "Hosting, dominio, CMS e manutenzione. Un esempio per un Sito di progetto o un Sito di istituto con Sanity:" },
      {
        type: "table",
        caption: "Costi correnti annuali, netti, ai prezzi dei fornitori di dicembre 2026",
        head: ["Voce", "All’anno"],
        rows: [
          ["Hosting standard in Germania e un dominio", "circa 105\u00a0€"],
          ["CMS: Sanity, piano gratuito", "0\u00a0$"],
          ["CMS: Sanity, piano a pagamento, quattro utenti", "720\u00a0$"],
          ["Manutenzione, Care", prices.careYear],
          ["Manutenzione, Care Plus", `da ${prices.carePlusYear}`],
        ],
      },
      { type: "p", text: "Nel piano gratuito di Sanity ogni utente ha i diritti di amministrazione, perciò per i team più grandi consigliamo il piano a pagamento. Altri sistemi e altri fornitori di hosting hanno altri prezzi. L’offerta elenca i costi per il vostro sito." },
      { type: "p", text: ["La nostra guida fa il calcolo su tre anni: ", buttons.costGuide, "."] },
    ],
  },
];

export const pricing = {
  meta,
  /** Name in the structured data. */
  serviceName: "Design e sviluppo di siti web per progetti e istituti di ricerca",
  title: "Offerte e prezzi",
  lead: prices.vatNote,

  offers: {
    id: "offers",
    items: [
      {
        id: "project-site",
        name: "Sito di progetto",
        price: prices.project,
        text: "Per un progetto finanziato che pubblica notizie, eventi e risultati.",
        limit: "Una lingua. Il vostro logo attuale.",
        action: { label: "Domande sul Sito di progetto", href: "/contact?offer=project-site#form" },
      },
      {
        id: "institute-site",
        name: "Sito di istituto",
        price: prices.institute,
        text: "Per un istituto, un programma o una fondazione che ha bisogno di un’identità visiva e di più lingue.",
        limit: "Logo e linee guida del marchio inclusi.",
        action: { label: "Domande sul Sito di istituto", href: "/contact?offer=institute-site#form" },
      },
      {
        id: "platform",
        name: "Piattaforma",
        price: prices.platform,
        text: "Chi visita il sito effettua l’accesso, cerca dati o invia qualcosa.",
        limit: "Preventivo dopo una chiamata per definire le esigenze.",
        action: { label: "Domande sulla Piattaforma", href: "/contact?offer=platform#form" },
      },
    ] as { id: "project-site" | "institute-site" | "platform"; name: string; price: string; text: string; limit: string; action: Link }[],
  },

  included: {
    id: "included",
    title: "In ogni offerta",
    items: [
      "Design per telefono e computer",
      "Un CMS configurato per il vostro team",
      "Redazione, traduzione e correzione dei testi",
      "Trasferimento dei contenuti del vecchio sito",
      "Realizzazione secondo WCAG 2.2 AA",
      "La nostra verifica di accessibilità, con rapporto",
      "I vostri PDF esistenti resi accessibili",
      "Un modulo di contatto collegato alla vostra casella di posta",
      "Di norma nessun tracciamento",
      "Un referente indicato per nome",
      "Formazione, codice, accessi e istruzioni scritte",
      "Difetti corretti senza costi, per almeno 30 giorni",
    ],
    note: "Usiamo l’IA per lavorare più in fretta. Il nostro team la guida e controlla ogni testo, e voi lo approvate. L’offerta indica le lingue, quante pagine scriviamo e trasferiamo, e su quanti PDF lavoriamo.",
  },

  exclusions: {
    id: "exclusions",
    title: "Non incluso",
    items: [
      "Foto, video, immagini e caratteri a pagamento",
      "Lingua dei segni tedesca e lingua facile",
      "Costi di hosting, dominio e licenze",
      "Testi e consulenza legali",
      "App per Android e iOS",
    ],
    note: "Vi serve qualcosa di questo elenco? Facciamo un preventivo a parte, o vi diciamo a quale tipo di specialista rivolgervi.",
  },

  compare: {
    id: "compare",
    title: "Le differenze",
    caption: "Differenze tra Sito di progetto, Sito di istituto e Piattaforma",
    feature: "Caratteristica",
    columns: {
      project: { name: "Sito di progetto", price: `da ${prices.project}` },
      institute: { name: "Sito di istituto", price: `da ${prices.institute}` },
      platform: { name: "Piattaforma", price: `da ${prices.platform}` },
    },
    rows: compareRows,
    note: "L’offerta indica il numero di tipi di pagina e di lingue.",
  },

  payment: {
    id: "payment",
    title: "Quando pagate",
    plans: [
      {
        title: "Enti pubblici e progetti sovvenzionati",
        steps: [
          { share: "40%", when: "Design accettato" },
          { share: "40%", when: "Realizzazione accettata" },
          { share: "20%", when: "Dopo la messa online" },
        ],
      },
      {
        title: "Organizzazioni private",
        steps: [
          { share: "30%", when: "All’ordine" },
          { share: "40%", when: "Design approvato" },
          { share: "30%", when: "Alla messa online" },
        ],
      },
    ] as { title: string; steps: { share: string; when: string }[] }[],
    link: { label: "Pagamento, difetti e recesso", href: "/procurement#payment" },
  },

  maintenance: {
    id: "maintenance",
    title: "Manutenzione facoltativa",
    /** Name in the structured data. */
    name: "Manutenzione",
    plans: maintenancePlans,
    nights: "Nessun servizio di notte né nel fine settimana.",
    /** {plan} becomes the name of the plan. */
    planFold: "Che cosa include {plan}",
    unusedHours: "Ore non usate",
    fold: "Orari, lavori extra e opzioni senza piano",
    details: [
      `${officeHours} I tempi indicati nei due piani sono tempi di risposta e di inizio lavori, non di riparazione.`,
      "Le modifiche che superano le prestazioni concordate o le ore incluse si concordano prima per iscritto. Ricevete un resoconto delle ore.",
      "Hosting, dominio ed eventuali costi del CMS si pagano direttamente al fornitore.",
      "Per un progetto finanziato, Care può durare fino alla fine del progetto, per un massimo di 36 mesi. Verificate se l’ente finanziatore accetta pagamenti anticipati.",
      "Senza un piano, gli aggiornamenti può installarli il vostro ufficio IT con le nostre istruzioni. Oppure li ordinate uno alla volta, alla tariffa oraria.",
    ],
  },

  hourlyRate: {
    id: "hourly-rate",
    title: "Lavori extra",
    price: prices.hourly,
    unit: "all’ora",
  },

  technicalReview: {
    id: "technical-review",
    title: "Analisi tecnica",
    price: prices.review,
    text: "Esaminiamo velocità, facilità d’uso, accessibilità e tecnologia del vostro sito. A voi resta un elenco scritto delle modifiche, in ordine di priorità.",
    limits: ["Importo detratto se ordinate un progetto entro 90 giorni.", "Non sostituisce una verifica indipendente."],
    action: { label: "Richiedete un’analisi", href: "/contact?offer=technical-review#form" },
  },

  questions: { id: "questions", title: "Altre domande", items: questions },

  closing: {
    title: "Quale data c’è nel vostro piano di lavoro?",
    action: links.contact,
    secondary: links.procurement,
  },
};
