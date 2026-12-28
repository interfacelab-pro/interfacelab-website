import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Dichiarazione di accessibilità",
  description: "Secondo quale standard è realizzato interfacelab.pro, come lo verifichiamo, i risultati, i limiti noti e come segnalare una barriera.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Standard",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Questa dichiarazione riguarda il sito web ${company.domain}. La pubblichiamo su base volontaria.` },
    ],
  },
  {
    id: "test",
    title: "Come verifichiamo",
    body: [
      { type: "p", text: "La nostra verifica è un’autovalutazione, svolta con l’aiuto di strumenti di IA. Riguarda tutte le pagine della versione inglese:" },
      {
        type: "list",
        items: [
          "uso con la sola tastiera",
          "ordine di lettura e nomi dei comandi, letti dall’albero di accessibilità del browser",
          "ingrandimento al 200% e al 400%, e maggiore spaziatura del testo",
          "contrasto di testo, campi e focus",
          "l’impostazione per ridurre le animazioni",
          "uno strumento di controllo automatico",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Risultati e limiti noti",
    body: [
      { type: "p", text: "Il 25 dicembre 2026 abbiamo verificato tutte le pagine della versione inglese in Google Chrome, su un’anteprima prima della messa online, in base alle WCAG 2.2, livelli A e AA. La verifica ha rilevato una non conformità, che abbiamo corretto: i termini tedeschi non erano contrassegnati come tedeschi. Lo strumento di controllo automatico, axe-core 4.10.3, non ha segnalato errori." },
      { type: "p", text: "In seguito il design è cambiato. Il 26 dicembre 2026 abbiamo ripetuto questi controlli su tutte le pagine della versione inglese, nello stesso browser: strumento automatico, uso con la tastiera, contrasto, ingrandimento, testo più grande e spaziatura del testo. Più tardi, lo stesso giorno, abbiamo controllato di nuovo e corretto quattro punti: un errore nel modulo di contatto che non veniva sempre annunciato, altri due termini stranieri non contrassegnati, i nomi delle colonne letti due volte nelle tabelle sui telefoni e una didascalia difficile da leggere nella modalità a contrasto elevato." },
      { type: "p", text: "Questi punti sono aperti:" },
      {
        type: "list",
        items: [
          "Non abbiamo ancora fatto prove con un vero lettore di schermo, e nessuna persona con disabilità ha partecipato.",
          "Non abbiamo ancora fatto prove in Safari, in Firefox o su telefoni reali.",
          ...(project ? [project.texts.picturesNote] : []),
          "Il modulo di contatto richiede un programma di posta. Se non lo avete, potete copiare l’indirizzo email e il vostro testo. I pulsanti per copiare richiedono JavaScript, ma l’indirizzo è sempre visibile sulla pagina.",
        ],
      },
      { type: "p", text: "Una verifica di questo tipo non può trovare ogni barriera. Per questo non affermiamo che il sito rispetti pienamente lo standard." },
    ],
  },
  {
    id: "report",
    title: "Segnalare un problema",
    body: [
      { type: "p", text: ["Scrivete a ", links.email, ". Indicate di quale pagina si tratta, che cosa volevate fare e quale browser o tecnologia assistiva usate. Vi diremo che cosa possiamo correggere e, se vi serve prima, vi invieremo il contenuto in un’altra forma."] },
      { type: "p", text: "Il modulo di contatto apre il vostro programma di posta. Se per voi non funziona, usate direttamente l’indirizzo email." },
    ],
  },
  {
    id: "company",
    title: "Chi pubblica questo sito",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Dichiarazione di accessibilità",
  lead: "Se qui qualcosa non funziona per voi, vogliamo saperlo.",
  updated: "2026-12-26",
  sections,
};
