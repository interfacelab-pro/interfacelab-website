import type { Guide } from "../../en/types";
import { legal, legalDisclaimer } from "../legal-facts";

export const accessibilityGuide: Guide = {
  slug: "website-accessibility-rules",
  meta: {
    title: "Accessibilità dei siti per la ricerca: norme UE e tedesche",
    description: "Come capire se la legge riguarda il vostro progetto o istituto, quale versione delle WCAG vale oggi e che cosa deve pubblicare un ente pubblico tedesco.",
    path: "/guides/website-accessibility-rules",
  },
  title: "Quali norme sull’accessibilità si applicano a un sito per la ricerca?",
  shortAnswer: "Dipende da chi gestisce il sito. Un ente pubblico deve rendere accessibile il proprio sito. La norma di riferimento è la EN 301 549, che oggi usa le WCAG 2.1 AA. In Germania il diritto federale o dei Länder aggiunge obblighi, come la dichiarazione di accessibilità. Per un’organizzazione privata, l’accessibilità può comunque essere una condizione del finanziamento.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "covered",
      title: "La legge riguarda il nostro istituto?",
      body: [
        { type: "p", text: legal.whoIsCovered.text },
        { type: "p", text: legal.ngoExclusion.text },
        { type: "p", text: "In un consorzio, chiedete quale partner gestisce il sito. Un sito gestito da un’università pubblica è in una posizione diversa da quello di un’associazione privata, anche se entrambi presentano lo stesso progetto." },
        {
          type: "table",
          caption: "Primo orientamento. Deve confermarlo il vostro ufficio legale.",
          head: ["Gestore del sito", "Posizione probabile"],
          rows: [
            ["Università pubblica, istituto federale o di un Land", "Si applicano le norme per gli enti pubblici"],
            ["Istituto di diritto privato, finanziato in prevalenza dallo Stato", "Può rientrarvi: verificate finanziamento e controllo"],
            ["Fondazione o associazione privata", "Spesso non vi rientra: verificate le condizioni della sovvenzione"],
            ["Spin-off di ricerca indipendente", "Di solito fuori dalle norme per gli enti pubblici"],
          ],
        },
        { type: "p", text: "In Germania gli enti federali seguono il diritto federale e gli enti dei Länder quello del proprio Land. Ognuno dei 16 Länder ha le proprie norme, quindi non copiate un testo da un altro istituto senza verificarlo." },
      ],
    },
    {
      id: "version",
      title: "Quale versione delle WCAG è richiesta?",
      body: [
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: legal.bitvVersion.text },
        { type: "p", text: legal.wcagNext.text },
        { type: "p", text: legal.enMoreThanWcag.text },
        { type: "p", text: "Per un nuovo sito consigliamo di seguire già ora le WCAG 2.2 AA. Aggiungono alcuni criteri, per esempio sulla dimensione delle aree su cui fare clic e sui dati da inserire più volte nei moduli. Nel contratto indicate anche la versione della norma EN 301 549." },
      ],
    },
    {
      id: "publish",
      title: "Che cosa dobbiamo pubblicare?",
      body: [
        { type: "p", text: legal.statementDuties.text },
        { type: "p", text: legal.signLanguage.text },
        { type: "p", text: "Il diritto dei Länder può essere diverso su entrambi i punti. I video in lingua dei segni e i testi in lingua facile sono opera di fornitori specializzati, quindi chiedete presto i preventivi." },
        { type: "h3", text: "Che cosa dovrebbe dire una dichiarazione di accessibilità" },
        {
          type: "list",
          items: [
            "Quale sito riguarda e quale standard è stato usato",
            "In che misura il sito rispetta lo standard, e quali parti non lo rispettano",
            "Perché queste parti non sono accessibili, e dove trovare un’alternativa",
            "Quando e da chi è stato verificato il sito",
            "Come segnalare una barriera, e a chi presentare reclamo se la risposta non aiuta",
          ],
        },
        { type: "p", text: "Il fornitore può consegnare i risultati della verifica. La dichiarazione è vostra, perché ne risponde la vostra organizzazione." },
      ],
    },
    {
      id: "order",
      title: "Che cosa chiediamo al fornitore?",
      body: [
        { type: "p", text: legal.accessibilityInProcurement.text },
        { type: "p", text: "Costa anche meno. In una bozza, un colore con poco contrasto si cambia in un minuto. Dopo la messa online, la stessa correzione può toccare ogni pagina e il materiale stampato." },
        {
          type: "list",
          ordered: true,
          items: [
            "Secondo quale standard, versione e livello realizzate il sito?",
            "Quali verifiche fate a mano, e quali con uno strumento automatico?",
            "Che cosa conterrà il rapporto?",
            "Chi corregge i difetti, e a spese di chi?",
          ],
        },
        { type: "p", text: "Gli strumenti automatici trovano solo una parte dei problemi. Uno strumento può dirvi che un’immagine non ha un testo alternativo. Non può dirvi che il testo è sbagliato. Serve una persona che usi il sito con la tastiera e con un lettore di schermo." },
      ],
    },
    {
      id: "daily-work",
      title: "Come resta accessibile il sito?",
      body: [
        { type: "p", text: "Ogni nuovo contenuto può aggiungere una barriera. Queste abitudini ne evitano molte:" },
        {
          type: "list",
          items: [
            "Scrivete testi alternativi per le immagini che contengono informazioni, soprattutto per i grafici.",
            "Usate i titoli per dare struttura, e nell’ordine giusto.",
            "Scrivete testi dei link comprensibili da soli. “Relazione annuale 2026” è meglio di “qui”.",
            "Aggiungete i sottotitoli ai video.",
            "Pubblicate i risultati prima di tutto come pagine web. Un file PDF richiede un lavoro di accessibilità a parte.",
          ],
        },
        { type: "p", text: "Formate tutte le persone che aggiornano il sito, e ripetete la formazione quando cambia la redazione." },
      ],
    },
    {
      id: "eaa",
      title: "Vale anche l’atto europeo sull’accessibilità?",
      body: [
        { type: "p", text: legal.bfsg.text },
        { type: "p", text: "Un sito che si limita a informare sulla ricerca è un caso diverso da un negozio online. Se il vostro sito vende biglietti, libri o corsi ai consumatori, chiedete al vostro ufficio legale anche di questa legge." },
      ],
    },
    {
      id: "checklist",
      title: "Lista di controllo",
      body: [
        {
          type: "list",
          ordered: true,
          items: [
            "Indicate l’organizzazione che gestisce il sito.",
            "Chiedete per iscritto al vostro ufficio legale se è soggetta agli obblighi, e in base a quale legge.",
            "Inserite nel capitolato la norma, la sua versione e le verifiche.",
            "Riservate fondi per la lingua dei segni e la lingua facile, se vi servono.",
            "Decidete chi aggiorna la dichiarazione.",
          ],
        },
        { type: "p", text: [{ label: "Che cosa scrivere nel capitolato di un sito per la ricerca", href: "/guides/website-specification" }] },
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
    title: "Come trattiamo l’accessibilità",
    text: "Standard, verifiche, rapporto e limiti, per chi da voi si occupa di accessibilità.",
    link: { label: "Le nostre risposte sull’accessibilità", href: "/procurement#accessibility" },
  },
};
