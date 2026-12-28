import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { links, prices } from "./shared";

const meta: Meta = {
  title: project?.work.title ?? "Come lavoriamo",
  description:
    project?.work.description ??
    "Come Interface Lab pianifica un sito per la ricerca: niente analisi delle visite, nessuna richiesta a terzi e cinque domande chiarite prima del design.",
  path: "/work",
};

export const work = {
  meta,
  title: project?.work.title ?? "Come lavoriamo",

  /** The head of the page. Its three ids are older anchors. */
  status: { id: "status", text: project?.work.lead ?? "Potete verificarlo su questo sito." },
  situation: { id: "situation" },
  notYet: { id: "not-yet" },

  decisions: {
    id: "decisions",
    title: project?.work.decisionsTitle ?? "Quattro decisioni prese per questo sito",
    labels: { question: "Domanda", choice: "Scelta", reason: "Motivo" },
    items: [
      {
        question: "Contiamo le visite?",
        choice: "Nessuno strumento di analisi",
        reason: "Senza tracciamento non serve un banner dei cookie. Lo svantaggio è che vediamo solo un numero approssimativo di visite, non che cosa si fa su una pagina.",
      },
      {
        question: "Da dove si caricano caratteri e immagini?",
        choice: "Dal nostro indirizzo",
        reason: "Arrivano da interfacelab.pro, come la pagina stessa, e il vostro browser contatta solo il nostro fornitore di hosting. Così c’è meno da spiegare al responsabile della protezione dei dati (RPD). Aprite gli strumenti di sviluppo del browser e verificatelo.",
      },
      {
        question: "Come funziona il modulo di contatto?",
        choice: "Con il vostro programma di posta",
        reason: "Il modulo scrive un’email che inviate voi. È meno comodo di un modulo normale, ma nessun dato del modulo passa per il nostro sito.",
      },
      {
        question: "Che cosa può archiviare l’ufficio acquisti?",
        choice: "Una pagina che si stampa come un documento",
        reason: "Su carta, la pagina per l’ufficio acquisti conserva domande, tabelle e data.",
      },
    ],
  },

  process: {
    id: "process",
    title: "Domande da chiarire finché cambiare costa poco",
    /** Under the artwork. It names the number of questions below. */
    artwork: "La nostra parte e la vostra. Cinque domande si chiariscono prima di iniziare il design.",
    items: [
      { title: "Chi approva?", text: "Mettiamo per iscritto quale ufficio decide su che cosa. Negli enti di ricerca sono più persone a poter dire di no." },
      { title: "Chi aggiornerà il sito?", text: "Il numero di persone in redazione e la loro esperienza determinano quale CMS è adatto." },
      { title: "Dove si possono conservare i dati?", text: "Un lettore video che l’ufficio per la protezione dei dati respinge non dovrebbe mai arrivare nella bozza." },
      { title: "Quando il lavoro è finito?", text: "Entrambe le parti fanno la verifica con lo stesso elenco scritto." },
      { title: "Chi sarà responsabile tra cinque anni?", text: "Qualcuno paga il dominio e installa gli aggiornamenti. Vogliamo che questo ruolo sia indicato nel documento di consegna." },
    ],
  },

  closing: {
    title: "Scoprite come lavoriamo sul vostro sito",
    text: `Iniziate con un’analisi tecnica a ${prices.review} netti. A voi resta un elenco di miglioramenti in ordine di priorità.`,
    action: { label: "Richiedete un’analisi", href: "/contact?offer=technical-review#form" },
    secondary: { label: "In che cosa consiste", href: "/pricing#technical-review" },
  },
};
