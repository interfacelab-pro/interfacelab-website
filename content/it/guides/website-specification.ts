import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Capitolato per il sito web di un progetto di ricerca",
    description: "Dieci punti per il capitolato (in Germania Leistungsbeschreibung) di un sito web per la ricerca, con frasi da copiare e adattare.",
    path: "/guides/website-specification",
  },
  title: "Che cosa scrivere nel capitolato di un sito per la ricerca",
  shortAnswer: "Per un sito piccolo bastano da due a quattro pagine. Indicate lo scopo, i tipi di pagina, i requisiti fissi e che cosa verificherete prima di pagare. Lasciate la soluzione tecnica al fornitore, a meno che il vostro ufficio IT non ne abbia stabilita una.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "Perché scriverlo per un sito piccolo?",
      body: [
        { type: "p", text: "Senza un capitolato, tre fornitori vi proporranno tre siti diversi. Non potete confrontare i prezzi, e l’ufficio acquisti può rimandare indietro la pratica." },
        { type: "p", text: "Le istituzioni tedesche chiamano questo documento Leistungsbeschreibung. Le frasi tra virgolette qui sotto sono esempi. Copiatele e cambiate ciò che non è adatto." },
      ],
    },
    {
      id: "purpose",
      title: "1. Scopo e destinatari",
      body: [
        { type: "p", text: "Descrivete il progetto in due frasi, poi elencate i destinatari in ordine di importanza. “Chiunque si interessi alla nostra ricerca” non aiuta chi progetta il sito." },
        { type: "note", text: "“Il sito informa gli ospedali sullo studio e offre ai partner uno spazio in cui pubblicare i risultati. Il destinatario principale è il personale clinico. Stampa ed ente finanziatore vengono dopo.”" },
      ],
    },
    {
      id: "content",
      title: "2. Tipi di pagina e contenuti",
      body: [
        { type: "p", text: "Elencate i tipi di pagina, per esempio pagina iniziale, notizia, evento, persona, pubblicazione e testo semplice. Aggiungete quanti contenuti prevedete nel primo anno, chi fornisce testi e immagini, e in quali lingue." },
        { type: "note", text: "“Il sito è in inglese e tedesco. Il committente fornisce tutti i testi in entrambe le lingue. Il fornitore inserisce le prime 20 pagine.”" },
      ],
    },
    {
      id: "editing",
      title: "3. Gestione dei contenuti",
      body: [
        { type: "p", text: "Dite quante persone aggiorneranno il sito, con quale frequenza, e che cosa devono poter modificare. Se il vostro ufficio IT dà assistenza a un solo sistema, indicatelo qui. Questo requisito può escludere molti fornitori, quindi verificate che sia una regola effettiva." },
      ],
    },
    {
      id: "data",
      title: "4. Hosting e dati personali",
      body: [
        { type: "p", text: "Parlate con il vostro responsabile della protezione dei dati (RPD) prima di scrivere questa parte. Chiedete dove si possono conservare i dati e quali servizi esterni sono ammessi." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "“Il sito è ospitato nell’UE. Non carica caratteri, script, mappe o video di terzi prima del consenso di chi lo visita. L’offerta elenca tutti i fornitori che trattano dati personali, con il luogo.”" },
      ],
    },
    {
      id: "accessibility",
      title: "5. Accessibilità",
      body: [
        { type: "p", text: "Indicate uno standard, un livello e una verifica. Nessuno può controllare la frase “Il sito deve essere accessibile”." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Dite anche chi verifica. Una verifica del fornitore e una di terzi hanno prezzo e peso diversi. Per saperne di più: ", { label: "quali norme sull’accessibilità si applicano a un sito per la ricerca", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "“Il sito soddisfa i requisiti per il web della norma EN 301 549 v3.2.1 e le WCAG 2.2, livello AA. Il fornitore verifica con tastiera, lettore di schermo e uno strumento automatico, e consegna un rapporto datato con i punti aperti.”" },
      ],
    },
    {
      id: "funder",
      title: "6. Requisiti dell’ente finanziatore",
      body: [
        { type: "p", text: "Copiate dalla vostra convenzione di sovvenzione il testo esatto e le regole sul logo. Spesso i partner ricordano una versione precedente." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Date",
      body: [
        { type: "p", text: "Indicate la data in cui il sito deve essere online, e il motivo. Poi contate a ritroso. Inserite nel calendario anche le vostre approvazioni, perché possono richiedere più tempo del design." },
        { type: "note", text: "“Il sito deve essere online il 30 giugno, perché va consegnata una relazione all’ente finanziatore. Il committente commenta le bozze entro dieci giorni lavorativi.”" },
      ],
    },
    {
      id: "acceptance",
      title: "8. Accettazione e pagamento",
      body: [
        { type: "p", text: "Mettete per iscritto che cosa verificherete prima di accettare il lavoro. Questo protegge entrambe le parti da una discussione finale sui gusti. Per esempio:" },
        {
          type: "list",
          items: [
            "Tutti i tipi di pagina concordati funzionano su telefono e computer.",
            "Due persone della vostra redazione hanno pubblicato una pagina senza aiuto.",
            "Il rapporto di accessibilità è stato consegnato e i suoi punti aperti sono concordati.",
            "Prima del consenso, il sito non invia richieste a terzi.",
          ],
        },
        { type: "p", text: "Collegate ogni pagamento a una parte del lavoro che avete accettato." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. Chi ospita il sito dopo la fine del progetto?",
      body: [
        { type: "p", text: "Decidetelo ora e mettetelo per iscritto. Indicate per quanto tempo il sito deve restare online e chi ne è responsabile quando il team di progetto non esiste più. Chiedete hosting e manutenzione come prezzo annuale separato." },
        { type: "note", text: "“Il sito resta online per cinque anni dopo la fine del progetto. L’offerta indica il costo annuale di hosting, aggiornamenti e backup.”" },
      ],
    },
    {
      id: "handover",
      title: "10. Diritti e consegna finale",
      body: [
        { type: "p", text: "Elencate che cosa volete ricevere: codice sorgente, file di design, accesso a tutti gli account e istruzioni scritte. Intestate dominio e hosting alla vostra organizzazione fin dal primo giorno." },
        { type: "note", text: "“Con il pagamento finale il committente riceve tutti i diritti sul codice e sul design realizzati per questo ordine. Un altro fornitore deve poter proseguire il lavoro con i documenti consegnati.”" },
      ],
    },
    {
      id: "compare",
      title: "Come confrontiamo le offerte?",
      body: [
        { type: "p", text: ["Fissate i criteri prima che arrivino le offerte. Due bandi pubblicati mostrano come procede chi acquista per un progetto. Lo ", { label: "ZOE Institute (PDF, in inglese)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " ha assegnato il 40% al prezzo, il 30% a esperienza e competenze tecniche, e il 10% ciascuno a esperienza con progetti pubblici o UE, lingua, e design inclusivo e senza barriere. ", { label: "OPERAS (PDF, in inglese)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " ha assegnato 30 punti al prezzo e 14 ciascuno all’accessibilità, al design e al piano di attuazione."] },
        { type: "p", text: ["Per un ordine piccolo può bastare una tabella con prezzo, voci mancanti e domande aperte. Il vostro ufficio acquisti sa quale forma gli serve. Per il budget: ", { label: "quanto costa il sito web di un progetto di ricerca", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: bando di gara, 2025 (PDF, in inglese)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: richiesta di offerte, giugno 2026 (PDF, in inglese)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Le nostre risposte a questi punti",
    text: "Hosting, dati personali, accessibilità e consegna finale con Interface Lab, in una pagina.",
    link: { label: "Per uffici acquisti e protezione dati", href: "/procurement" },
  },
};
