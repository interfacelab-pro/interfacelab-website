import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "Quanto costa il sito web di un progetto di ricerca?",
    description: "Budget pubblicati da 700\u00a0€ a 54.621\u00a0€, che cosa incide sul prezzo, un calcolo su tre anni e i costi che spesso si dimenticano.",
    path: "/guides/research-project-website-cost",
  },
  title: "Quanto costa il sito web di un progetto di ricerca?",
  shortAnswer: `Le cifre pubblicate vanno da 700\u00a0€ per un sito già pronto a più di 50.000\u00a0€ per un sito con una banca dati. I siti di progetto di Interface Lab partono da ${prices.project} netti. Prevedete anche gli anni dopo la messa online: hosting e il nostro piano di manutenzione più piccolo aggiungono circa 1.300\u00a0€ all’anno.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "Quanto pagano gli altri?",
      body: [
        { type: "p", text: "Poche agenzie pubblicano i prezzi. A dicembre 2026 abbiamo letto i siti di undici fornitori che lavorano per la ricerca e per clienti pubblici in Europa. Solo uno indicava cifre nella pagina che abbiamo letto. I bandi sono una fonte migliore, perché gli acquirenti pubblici indicano spesso un budget." },
        {
          type: "table",
          caption: "Prezzi e budget pubblicati, 2025 e 2026",
          head: ["Che cosa è stato offerto o acquistato", "Importo"],
          rows: [
            ["Sito di progetto già pronto di un fornitore specializzato", "700\u00a0€ o 1.500\u00a0€, più 15\u00a0€ al mese"],
            ["Il nostro Sito di progetto", `da ${prices.project} netti`],
            ["Nuovo design e ampliamento di tre piattaforme Drupal, OPERAS, Bruxelles, 2026", "circa 45.000\u00a0€ netti"],
            ["Ampliamento di un sito di progetto WordPress con una banca dati, ZOE Institute, Colonia, 2025", "54.621,85\u00a0€ netti"],
          ],
        },
        { type: "p", text: "Questi importi corrispondono a cose molto diverse, perciò mostrano un intervallo e non una media. I piccoli ordini diretti sono pubblicati di rado. Non ne abbiamo trovato quasi nessuna traccia pubblica." },
      ],
    },
    {
      id: "drivers",
      title: "Che cosa fa salire il prezzo?",
      body: [
        { type: "p", text: "Il numero di pagine conta meno di quanto si creda. Venti pagine di pubblicazioni con la stessa impaginazione si realizzano in fretta. Quattro pagine con quattro impaginazioni no." },
        {
          type: "list",
          items: [
            "Tipi di pagina: ogni nuova impaginazione va progettata, realizzata e verificata.",
            "Lingue: ognuna aggiunge lavoro nel CMS, nei menu e nelle verifiche. Chiedete se la traduzione è inclusa.",
            "Identità visiva: se il progetto non ha un logo, qualcuno lo disegna e lo fa approvare dal consorzio.",
            "Funzioni: accessi riservati, banche dati e invio di dati richiedono sicurezza e assistenza nel tempo.",
            "Vecchi contenuti: trasferire a mano 300 notizie può richiedere più tempo che realizzare il sito.",
            "Approvazioni: tre giri di commenti di otto partner costano ore di lavoro effettive.",
          ],
        },
        { type: "p", text: "L’ultimo punto dipende da voi. Indicate una persona che raccolga i commenti e abbia l’ultima parola." },
      ],
    },
    {
      id: "three-years",
      title: "Quanto costa in tre anni?",
      body: [
        { type: "p", text: "La realizzazione si paga una volta. Aggiornamenti e piccole modifiche tornano ogni anno. Ecco un sito con tre modi di gestirlo, calcolati con i nostri prezzi." },
        {
          type: "table",
          caption: "Sito di progetto in tre anni, importi netti, senza hosting, dominio e costi del CMS",
          head: ["Voce", "Care", "Singoli ordini", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x 99 = 1,188; 16 x 85 = 1,360; 12 x 500 = 6,000 (EUR). */
          rows: [
            ["Sito web", "4.500\u00a0€", "4.500\u00a0€", "4.500\u00a0€"],
            ["Primo anno", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Secondo anno", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Terzo anno", "1.188\u00a0€", "1.360\u00a0€", "6.000\u00a0€"],
            ["Totale", "8.064\u00a0€", "8.580\u00a0€", "22.500\u00a0€"],
          ],
        },
        { type: "p", text: "Care comprende aggiornamenti, controlli e tre ore di piccole modifiche all’anno. Care Plus parte da 500\u00a0€ al mese e include quattro ore di lavoro ogni mese, quindi è adatto a un sito che cambia di continuo. Le cifre per i singoli ordini presuppongono 16 ore all’anno a 85\u00a0€. Il numero di ore è un esempio. Con i singoli ordini nessuno tiene d’occhio il sito nel frattempo, quindi i problemi deve notarli il vostro team." },
        { type: "p", text: "Un hosting standard in Germania e un dominio costano circa 105\u00a0€ all’anno. Il CMS ha un prezzo proprio. Sanity, per esempio, è gratuito oppure costa 720\u00a0$ all’anno con quattro utenti nel piano a pagamento." },
        { type: "p", text: "Chiedete a ogni fornitore il costo annuale. Un preventivo che contiene solo la realizzazione è incompleto." },
      ],
    },
    {
      id: "after-the-grant",
      title: "Che cosa resta dopo la sovvenzione?",
      body: [
        { type: "p", text: "Hosting, dominio, licenze e aggiornamenti continuano finché il sito è online. Chiedete presto all’ente finanziatore se copre i costi dopo la fine della sovvenzione. Se non lo fa, decidete quale partner se ne fa carico." },
        { type: "p", text: ["Alcune istituzioni ne fanno una condizione. L’", { label: "Università di Kassel", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " ammette siti di agenzie esterne solo in casi eccezionali e motivati. Hosting, manutenzione e sicurezza devono allora essere finanziati per l’intera vita del sito."] },
        { type: "h3", text: "Costi che spesso mancano nel budget" },
        {
          type: "list",
          items: [
            "Foto, video e caratteri a pagamento",
            "Costi di licenza del CMS",
            "Una verifica di accessibilità indipendente, se la vostra istituzione la richiede",
            "Video in lingua dei segni e testi in lingua facile, se siete un ente federale tedesco",
            "Il vostro tempo, soprattutto per raccogliere i testi dei partner",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "Un progetto Orizzonte Europa deve avere un sito proprio?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Ponetevi altre due domande. La vostra università o il vostro istituto offre pagine di progetto? I partner hanno bisogno di un indirizzo neutrale, che non appartenga a nessuno di loro? Se basta una pagina su un sito esistente, risparmiate ogni anno." },
        { type: "p", text: ["Che cosa deve mostrare un sito di questo tipo: ", { label: "regole e lista di controllo per Orizzonte Europa", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "Possiamo ordinare senza gara?",
      body: [
        { type: "p", text: "Dipende da chi siete e da quale legge si applica. Chiedete al vostro ufficio acquisti prima di richiedere preventivi. In Germania i limiti variano:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "Come giustifichiamo il prezzo?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Inviate un breve ", { label: "capitolato", href: "/guides/website-specification" }, " a più fornitori e chiedete a ciascuno le stesse voci: design, realizzazione, test di accessibilità, formazione e consegna finale, costi annuali e una tariffa oraria per le modifiche."] },
        { type: "p", text: "Conservate i preventivi, con un paragrafo sul motivo per cui avete scelto il fornitore. Se un’offerta costa molto meno, guardate che cosa manca prima di confrontare i totali." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: bando di gara, 2025 (PDF, in inglese)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: richiesta di offerte, giugno 2026 (PDF, in inglese)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Università di Kassel: regole per i siti web esterni (in tedesco)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "I nostri prezzi",
    text: "Tre prezzi di partenza, e che cosa non è incluso.",
    link: { label: "Offerte e prezzi", href: "/pricing" },
  },
};
