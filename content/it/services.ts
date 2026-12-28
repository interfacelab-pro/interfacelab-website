import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Design, sviluppo e manutenzione di siti per la ricerca",
  description: "Che cosa facciamo per progetti e istituti di ricerca: design, sviluppo, accessibilità, manutenzione e migrazione di siti, e app per Android e iOS.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration" | "apps";
  title: string;
  text: string;
  /** A condition that must stay visible. */
  limit?: string;
  receive: string;
  link?: Link;
  /** Folded. */
  details: RichText;
  need: string;
};

const items: Service[] = [
  {
    id: "design",
    title: "Design",
    text: "Otto partner inviano otto loghi e una cartella di testi. Noi mettiamo ordine, poi progettiamo ogni tipo di pagina.",
    receive: "struttura delle pagine e bozze grafiche approvate.",
    details: "Per prima cosa capiamo chi visita il sito e che cosa cerca. Le bozze grafiche riguardano telefono e computer. A partire dal Sito di istituto ricevete anche un logo e le linee guida del marchio.",
    need: "una persona che raccolga tutti i commenti e decida.",
  },
  {
    id: "build",
    title: "Realizzazione",
    text: "Il vostro team deve poter pubblicare una notizia senza chiamare chi ha sviluppato il sito. Scegliamo la tecnologia e il CMS in base al vostro progetto.",
    receive: "il sito, il codice, le istruzioni e la formazione.",
    details: "Per la tecnologia, Next.js e Astro sono due delle opzioni possibili. Il CMS, cioè il sistema per gestire i contenuti, può essere Sanity, un altro prodotto o uno creato per voi. Ha campi per notizie, persone, eventi e pubblicazioni. L’impaginazione resta intatta anche quando ci lavorano molte persone.",
    need: "testi o appunti, immagini e una persona della futura redazione che provi presto il sistema.",
  },
  {
    id: "accessibility",
    title: "Accessibilità",
    text: "Una dichiarazione di accessibilità ha bisogno di fatti. Una volta realizzate le pagine, le proviamo con tastiera, lettore di schermo e uno strumento automatico.",
    receive: "un rapporto datato, con metodo e punti aperti.",
    details: [
      "I fatti sono che cosa è stato verificato, quando, e che cosa resta aperto. Controlliamo contrasto e struttura anche prima, nelle bozze grafiche. ",
      { label: "Come verifichiamo l’accessibilità", href: "/procurement#accessibility" },
    ],
    need: "le norme che valgono per la vostra organizzazione, confermate dal vostro ufficio legale.",
  },
  {
    id: "maintenance",
    title: "Manutenzione",
    text: "Il finanziamento finisce, ma il sito resta online. Installiamo gli aggiornamenti, teniamo il sito sotto controllo e facciamo piccole modifiche.",
    receive: "un piano, oppure lavoro a ore.",
    link: { label: "Prezzi della manutenzione", href: "/pricing#maintenance" },
    details: "Se può occuparsene il vostro ufficio IT, lasciate che lo faccia.",
    need: "il nome di chi risponderà del sito dopo il progetto.",
  },
  {
    id: "migration",
    title: "Migrazione",
    text: "Nessuno dà più assistenza al vecchio sistema, o nessuno ha la password. Trasferiamo le pagine concordate e reindirizziamo i vecchi link.",
    limit: "Inclusa in tutte e tre le offerte.",
    receive: "un elenco delle pagine, i contenuti trasferiti e i reindirizzamenti.",
    details: [
      "Elenchiamo le pagine esistenti e concordiamo con voi che cosa conservare. Se avete il controllo del vecchio indirizzo, i link alle pagine trasferite portano a quelle nuove. L’offerta indica quante pagine trasferiamo. ",
      { label: "Che cosa include ogni offerta", href: "/pricing#included" },
    ],
    need: "l’accesso al vecchio sito o al suo hosting, e una decisione su che cosa si può eliminare. Senza accesso, cerchiamo prima un’altra strada.",
  },
  {
    id: "apps",
    title: "App",
    text: "Alcuni progetti hanno bisogno di un’app accanto al sito, per esempio per raccogliere dati senza connessione. La sviluppiamo per Android e iOS.",
    limit: "Un’aggiunta al vostro sito, con preventivo a parte.",
    receive: "l’app, il codice e le istruzioni.",
    link: { label: "Chiedere informazioni su un’app", href: "/contact?offer=app#form" },
    details: [
      "Spesso basta un buon sito, e in quel caso ve lo diciamo. Un’app è utile per lavorare offline, per usare sensori o per attività regolari dei partecipanti. App e sito possono usare lo stesso CMS. ",
      { label: "Che cosa sapere prima di ordinare un’app", href: "/procurement#apps" },
    ],
    need: "una descrizione di che cosa si deve poter fare con l’app, e account Apple e Google intestati alla vostra organizzazione.",
  },
];

export const services = {
  meta,
  title: "Che cosa facciamo per progetti e istituti",
  lead: "Ogni servizio si conclude con qualcosa che resta a voi.",
  labels: { receive: "Ricevete:", need: "Da voi ci serve:", fold: "Dettagli e vostro contributo" },
  items,
  closing: { title: "Quanto costa", action: buttons.seePrices },
};
