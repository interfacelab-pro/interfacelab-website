import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Siti per la ricerca: acquisti e protezione dei dati",
  description: "Fornitore, prezzi, hosting, dati personali, accordo sul trattamento, accessibilità, aggiornamenti, proprietà e cambio fornitore. Da inoltrare o stampare.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "Con chi stipuliamo il contratto?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. N. di registro ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "Quanto costa?",
    answer: `Un Sito di progetto parte da ${prices.project}, un Sito di istituto da ${prices.institute}, una Piattaforma da ${prices.platform}. Sempre IVA esclusa.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Quale standard di accessibilità seguite?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Fornitore",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `Con ${company.legalName} (osaühing), società a responsabilità limitata di diritto estone. Interface Lab è il suo marchio.`,
        facts: [
          { label: "Registro", value: `${company.registerName}, n.\u00a0${company.registerNumber}` },
          { label: "Data di registrazione", value: company.registeredOn },
          { label: "Indirizzo", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Rappresentata da", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Email", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Chi svolge il lavoro?",
        short: "Il nostro team progetta, realizza e verifica. Quando serve una competenza specialistica in più, coinvolgiamo chi la possiede. L’offerta indica il vostro referente, chi è responsabile di che cosa ed eventuali subappaltatori.",
        answer: [
          { type: "p", text: `Il contratto è solo con ${company.legalName}. Controlliamo il lavoro di chi collabora con noi e ne rispondiamo come del nostro.` },
          { type: "p", text: "Le responsabilità indicate nell’offerta riguardano design, sviluppo e test di accessibilità." },
        ],
      },
      {
        id: "references",
        question: "Quali referenze avete?",
        short:
          project?.texts.referencesShort ??
          "Non possiamo rivelare i nomi dei clienti. I nostri lavori passati riguardano la ricerca finanziata con fondi pubblici: design e sviluppo di siti web, un CMS e materiale di presentazione.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "Il lavoro comprendeva:" },
          {
            type: "list",
            items: [
              "Design e sviluppo di siti web",
              "Codice su GitHub con la cronologia delle versioni, pubblicazione tramite Vercel",
              "Sanity come CMS, configurato per le persone che lo usano",
              "Opuscolo di presentazione, con un modello",
            ],
          },
          { type: "p", text: `La società è stata registrata il ${company.registeredOn}. Non possiamo dimostrare un fatturato per gli anni precedenti e non vantiamo certificazioni. Se la vostra procedura richiede l’uno o le altre, non abbiamo i requisiti.` },
        ],
      },
      {
        id: "insurance",
        question: "Siete assicurati?",
        short: `No. ${company.legalName} al momento non ha un’assicurazione per la responsabilità civile d’impresa. Se per voi è un requisito, ditecelo prima dell’offerta.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Prezzi e pagamento",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Altri prezzi, IVA esclusa",
            head: ["Voce", "Prezzo"],
            rows: [
              ["Analisi tecnica di un sito esistente", prices.review],
              ["Lavori oltre le prestazioni concordate", `${prices.hourly} all’ora`],
              ["Manutenzione, Care", `${prices.careMonth} al mese (${prices.careYear} all’anno)`],
              ["Manutenzione, Care Plus", `da ${prices.carePlusMonth} al mese (da ${prices.carePlusYear} all’anno)`],
            ],
          },
          { type: "p", text: ["L’offerta indica un prezzo fisso, con design e realizzazione come voci separate. Inclusi, nelle quantità indicate nell’offerta: redazione e traduzione dei testi, trasferimento dei vecchi contenuti, PDF accessibili e la nostra verifica di accessibilità. Non inclusi: foto, video, immagini e caratteri a pagamento, lingua dei segni tedesca e lingua facile, testi legali, costi di hosting, dominio e licenze. ", { label: "Confrontate le tre offerte", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Sviluppate anche app?",
        short: "Sì, per Android e iOS, se il vostro progetto web ne ha bisogno. Facciamo un preventivo a parte.",
        answer: [
          { type: "p", text: "A molti progetti basta un buon sito. Un’app può avere senso per lavorare offline, per usare sensori o per attività regolari dei partecipanti." },
          { type: "p", text: "Gli account Apple e Google dovrebbero appartenere alla vostra organizzazione, non a noi. Apple chiede 99 dollari all’anno, Google 25 dollari una sola volta. Apple può esentare dal pagamento alcuni enti pubblici, istituti di istruzione e organizzazioni non profit. Ogni store decide da sé se accettare un’app." },
          { type: "p", text: "Di norma gli enti pubblici devono rendere accessibili anche le proprie app e pubblicare una dichiarazione di accessibilità separata. La nostra offerta per l’app indica come la testiamo." },
          { type: "p", text: "Un’app può raccogliere dati personali, e le notifiche push passano di solito da Apple o Google. Coinvolgete presto il vostro responsabile della protezione dei dati." },
          { type: "p", text: "Entrambi gli store alzano regolarmente i requisiti tecnici. Prevedete aggiornamenti dopo il lancio e decidete che cosa succederà all’app alla fine del progetto. I nostri piani di manutenzione riguardano i siti. La manutenzione di un’app si concorda a parte." },
        ],
      },
      {
        id: "vat",
        question: "L’IVA è inclusa?",
        short: `No. Tutti i prezzi sono netti. ${company.legalName} al momento non ha una partita IVA.`,
        answer: [
          { type: "p", text: "L’offerta indica come viene trattata l’IVA per la vostra organizzazione e il vostro paese." },
        ],
      },
      {
        id: "payment",
        question: "Quando paghiamo?",
        short: "Enti pubblici e progetti sovvenzionati pagano dopo aver accettato ogni parte del lavoro. Le organizzazioni private pagano il 70% prima della messa online, acconto compreso.",
        answer: [
          { type: "p", text: "Per enti pubblici e progetti sovvenzionati: 40% per il design, 40% per la realizzazione e 20% dopo la messa online." },
          { type: "p", text: "Per organizzazioni private: 30% all’ordine, 40% all’approvazione del design e 30% alla messa online." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "Quanto tempo ci vuole?",
        short: "L’offerta scritta contiene un calendario costruito intorno alla vostra data di messa online.",
        answer: [
          { type: "p", text: "Due fattori incidono più di altri: quando arrivano i vostri testi e le immagini, e con quale rapidità approvano i vostri partner." },
        ],
      },
      {
        id: "scope-changes",
        question: "E se cambiano le prestazioni richieste?",
        short: `Prima vi inviamo un preventivo scritto, a ${prices.hourly} netti all’ora. Senza la vostra approvazione scritta, prestazioni e prezzo restano invariati.`,
      },
      {
        id: "defects",
        question: "E se il risultato non corrisponde all’offerta?",
        short: "Interface Lab corregge senza costi i difetti del proprio lavoro, per almeno 30 giorni dopo la messa online.",
        answer: [
          { type: "p", text: "L’offerta indica il periodo esatto. Contiene anche i criteri di accettazione che entrambe le parti usano per la verifica. I diritti che vi spettano per legge restano invariati." },
        ],
      },
      {
        id: "cancellation",
        question: "Possiamo recedere durante il progetto?",
        short: "Sì. Il costo dipende dalla fase e dal vostro piano di pagamento.",
        answer: [
          { type: "p", text: `Enti pubblici e progetti sovvenzionati pagano le parti già accettate e le ore già lavorate su quella successiva, a ${prices.hourly} all’ora.` },
          { type: "p", text: `Se un’altra organizzazione privata recede prima di approvare il design, tratteniamo il 30% versato all’ordine. Non fatturiamo altro. Dopo l’approvazione fatturiamo tutte le ore lavorate dall’ordine in poi, a ${prices.hourly} all’ora, e detraiamo tutto ciò che avete pagato, acconto compreso. In totale non pagate mai più del prezzo concordato.` },
          { type: "p", text: `Esempio: un Sito di progetto costa ${prices.project} netti e avete versato un acconto di 1.350\u00a0€. Recedete dopo aver approvato il design, prima del secondo pagamento. Abbiamo lavorato 40 ore, cioè 3.400\u00a0€. Detraiamo i 1.350\u00a0€ e pagate 2.050\u00a0€.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hosting e dati personali",
    questions: [
      {
        id: "hosting",
        question: "Dove è ospitato il sito?",
        short: "Sui server di un fornitore di hosting che scegliamo con voi. Se il sito deve restare nell’UE, usiamo un fornitore europeo.",
        answer: [
          { type: "p", text: "Se non è richiesto l’hosting nell’UE, Cloudflare è una valida opzione. Protegge dagli attacchi di sovraccarico (DDoS) e cifra ogni connessione. Trasmette le pagine da centri dati in più di 300 città, così si caricano in fretta anche per i partner in altri paesi. È certificata ISO 27001. Cloudflare è una società statunitense, e i dati possono essere trattati fuori dall’UE." },
          { type: "p", text: "Se le vostre regole richiedono l’hosting nell’UE, usiamo un fornitore europeo con il centro dati nell’UE, oppure i vostri server. L’offerta indica il fornitore e il luogo, così conoscete entrambi prima di firmare." },
          { type: "p", text: "Questo vale per l’hosting. Il CMS, il backup del codice e lo strumento di IA possono trattare dati fuori dall’UE. Se le vostre regole lo escludono, ditecelo prima dell’offerta, così possiamo valutare altre opzioni." },
          { type: "p", text: "L’account di hosting e il dominio sono a vostro nome: noi li configuriamo e voi accettate il contratto. È lì che si trova il sito. GitHub conserva solo un backup del codice." },
        ],
      },
      {
        id: "subprocessors",
        question: "Chi altro tratta i dati?",
        short: "Il fornitore di hosting e il CMS che scegliamo con voi, GitHub come backup del codice e Anthropic per il supporto dell’IA nei testi. L’offerta li elenca tutti.",
        answer: [
          { type: "p", text: "Questa è la configurazione abituale per un Sito di progetto o un Sito di istituto. L’offerta elenca i fornitori per il vostro sito." },
          {
            type: "table",
            caption: "Fornitori abituali",
            head: ["Servizio", "Azienda", "Luogo dei dati"],
            rows: [
              ["Sito web e log del server", "Scelta con voi", "Indicato nell’offerta, nell’UE se lo richiedete"],
              ["Sistema di gestione dei contenuti (CMS)", "Scelta con voi, per esempio Sanity US Inc., USA", "Con Sanity: Belgio (principale) e USA, con copie temporanee in altri paesi"],
              ["Backup e cronologia delle versioni del codice", "GitHub, Inc., USA", "USA e altri paesi"],
              ["Supporto dell’IA per ricerche e testi (Claude)", "Anthropic, USA o Irlanda, a seconda del contratto", "Indicato nell’offerta"],
              ["Esportazione mensile dei contenuti, con un piano di manutenzione", "Indicata nell’offerta", "UE"],
            ],
          },
          { type: "p", text: "GitHub conserva un backup del codice con tutte le versioni precedenti, e il nostro team ci lavora. Non riceve dati su chi visita il vostro sito. Registra i nomi e gli indirizzi email delle persone che lavorano al codice, e gli eventuali testi che ne fanno parte. L’offerta indica di chi è l’account GitHub usato e quale contratto si applica." },
          { type: "p", text: "Sanity è una delle opzioni per il CMS. Possiamo anche usarne un altro, o crearne uno per il vostro progetto. La scelta può modificare il prezzo, e l’offerta la indica." },
          { type: "p", text: "Se scegliete Sanity, le sue condizioni standard indicano come parte contraente Sanity US Inc., San Francisco. Sanity dichiara che la sua banca dati dei contenuti si trova attualmente in Belgio, su Google Cloud. Indica anche gli Stati Uniti come luogo di trattamento, e alcuni fornitori di cui si avvale si trovano negli USA. Il suo accordo sul trattamento dei dati comprende le clausole contrattuali tipo dell’UE." },
          { type: "p", text: "Sanity conserva i contenuti del sito, compresi eventuali nomi o foto che pubblicate, e gli account della vostra redazione. In un sito standard chi lo visita non si collega a Sanity: contenuti, immagini e file vengono copiati presso il vostro fornitore di hosting quando il sito viene generato. Se il vostro sito ha bisogno di un collegamento diretto, l’offerta lo dice." },
          { type: "p", text: ["L’account Sanity è vostro, e siete voi ad accettarne il contratto. ", { label: "Elenco dei sub-responsabili di Sanity (in inglese)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "Un sito standard comporta questi dati personali:" },
          {
            type: "table",
            caption: "Dati personali in un Sito di progetto o Sito di istituto standard",
            head: ["Dati", "Finalità", "Destinatario"],
            rows: [
              ["Indirizzo IP e ora di accesso", "Trasmissione delle pagine e sicurezza", "Fornitore di hosting"],
              ["Dati inseriti nel modulo di contatto", "Risposta alla richiesta", "Fornitore di hosting, un servizio di posta se necessario, poi la vostra casella"],
              ["Nomi, foto e contatti che pubblicate", "Contenuti del vostro sito", "CMS, fornitore di hosting, e Anthropic se l’IA è usata su testi che li contengono"],
              ["Nomi, email e indirizzi IP della redazione", "Accesso al CMS", "CMS"],
            ],
          },
          { type: "p", text: "Una Piattaforma può trattarne di più. Elenchiamo con voi questi campi di dati prima che inizi il design." },
        ],
      },
      {
        id: "ai",
        question: "Usate l’IA?",
        short: "Sì. Usiamo Claude, della società statunitense Anthropic, per fare ricerche e scrivere bozze più in fretta. Il nostro team lo guida e controlla ogni testo.",
        answer: [
          { type: "p", text: "Diamo noi le indicazioni, verifichiamo i fatti sulle fonti e curiamo la forma. Nulla va online finché non lo approvate." },
          { type: "p", text: "L’offerta indica quale contratto si applica e dove vengono trattati i dati. Se non volete che l’IA sia usata sui vostri testi, ditecelo prima dell’offerta. Il prezzo può cambiare." },
        ],
      },
      {
        id: "processor-contract",
        question: "C’è un accordo sul trattamento dei dati (AV-Vertrag)?",
        short: "Sì. Interface Lab ne firma uno prima di accedere a dati personali per vostro conto. Potete inviarci il vostro modello.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Gli account presso fornitori esterni, come quello di hosting, sono a vostro nome. I loro accordi standard sul trattamento dei dati li accettate voi, online." },
        ],
      },
      {
        id: "cookies",
        question: "Il sito ha bisogno di un banner dei cookie?",
        short: "Non nella versione che consegniamo di norma: niente strumenti di analisi, niente video o mappe incorporati, niente caratteri da altri indirizzi.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Se chiedete un servizio che richiede il consenso, ve lo diciamo prima di integrarlo, così può decidere il vostro responsabile della protezione dei dati (RPD)." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibilità",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "Il livello è lo stesso in ogni offerta." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "Come verificate, e che cosa riceviamo?",
        short: "Verifichiamo a mano e con uno strumento automatico, e vi consegniamo un rapporto scritto. È una verifica nostra, non indipendente.",
        answer: [
          { type: "p", text: "Proviamo ogni tipo di pagina con la tastiera, con un lettore di schermo, con ingrandimento al 400% e con uno strumento di controllo automatico, e ne verifichiamo il contrasto." },
          { type: "p", text: "Il rapporto indica la data, le pagine, il metodo e i punti aperti. Potete usarlo per la vostra dichiarazione di accessibilità." },
          { type: "p", text: "La nostra verifica è inclusa in ogni offerta. Se ve ne serve una di un organismo indipendente, è una voce a parte." },
          { type: "p", text: ["Non abbiamo ancora provato il nostro sito con un vero lettore di schermo. La sua ", { label: "dichiarazione di accessibilità", href: "/accessibility" }, " elenca tutti i punti aperti."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "Che cosa resta di nostra responsabilità?",
        short: "Pubblicate voi la dichiarazione di accessibilità e rispondete dei contenuti che aggiungete in seguito.",
        answer: [
          { type: "p", text: "Nuove immagini, tabelle e file PDF possono creare nuove barriere. La nostra formazione tratta questo tema." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Il nostro prezzo non include queste spiegazioni. ", { label: "Quali norme sull’accessibilità si applicano", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Sicurezza e manutenzione",
    questions: [
      {
        id: "updates",
        question: "Chi installa gli aggiornamenti?",
        short: "Interface Lab, fino a 30 giorni dopo la messa online. Poi scegliete voi: un piano di manutenzione, il vostro ufficio IT o singoli ordini.",
        answer: [
          { type: "p", text: `Il vostro ufficio IT lavorerebbe con le nostre istruzioni scritte. I singoli ordini costano ${prices.hourly} all’ora, e tra l’uno e l’altro nessuno tiene d’occhio il sito.` },
          { type: "p", text: "Indicate una persona responsabile prima della messa online. Un sito senza aggiornamenti diventa un rischio per la sicurezza." },
          {
            type: "table",
            caption: "Piani di manutenzione, IVA esclusa",
            head: ["Voce", care.name, carePlus.name],
            rows: [
              ["Prezzo", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Aggiornamenti", "Quattro cicli all’anno, più le correzioni di sicurezza critiche", "Ogni mese, più le correzioni di sicurezza critiche"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Lavori extra", `${prices.hourly} all’ora, concordati prima per iscritto`, `${prices.hourly} all’ora, concordati prima per iscritto`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Che cosa include ogni piano", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Chi conserva i backup?",
        short: "Il fornitore di hosting fa il backup del sito, come indicato nell’offerta. GitHub conserva il codice. I contenuti del CMS richiedono un’esportazione propria.",
        answer: [
          { type: "p", text: "L’offerta indica con quale frequenza il fornitore di hosting fa i backup e per quanto tempo li conserva. GitHub conserva tutte le versioni precedenti del codice, ma non i contenuti del CMS." },
          { type: "p", text: "I nostri piani di manutenzione comprendono un’esportazione mensile dei vostri contenuti, e le ultime dodici esportazioni restano conservate nell’UE. Senza un piano, i contenuti deve esportarli il vostro team, a meno che l’offerta non indichi un altro backup." },
        ],
      },
      {
        id: "incidents",
        question: "Che cosa succede in caso di incidente di sicurezza?",
        short: "Vi avvisiamo per email senza ingiustificato ritardo quando veniamo a conoscenza di un incidente che riguarda il vostro sito o i suoi dati.",
        answer: [
          { type: "p", text: "Vi diciamo che cosa sappiamo, che cosa stiamo facendo e che cosa dovete decidere. I dettagli sono nell’accordo sul trattamento dei dati." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Proprietà e consegna finale",
    questions: [
      {
        id: "rights",
        question: "Di chi sono il codice e il design?",
        short: "Vostri: con il pagamento finale vi cediamo i diritti di utilizzazione economica su ciò che creiamo per voi. Alcune parti, come il software open source, mantengono le proprie condizioni.",
        answer: [
          { type: "p", text: `Fino al pagamento finale il lavoro appartiene a ${company.legalName}. Potete usare il sito fin dalla messa online.` },
          { type: "p", text: "Anche caratteri o immagini acquistati mantengono le proprie condizioni, e così il CMS se è un servizio in abbonamento. L’offerta elenca queste parti." },
        ],
      },
      {
        id: "handover",
        question: "Che cosa riceviamo?",
        short: "Codice, file di design, account, istruzioni, rapporto di accessibilità e una sessione di formazione. Un altro fornitore può proseguire da lì.",
        answer: [
          { type: "p", text: "Il codice sorgente è accompagnato dalla cronologia delle modifiche. Gli account per hosting, dominio ed eventuale CMS in abbonamento sono a vostro nome. Se creiamo noi il CMS, ne ricevete il codice. Le istruzioni sono scritte e spiegano come modificare i contenuti e aggiornare il sito. La formazione è per la vostra redazione." },
        ],
      },
      {
        id: "continuity",
        question: "E se Interface Lab cessa l’attività?",
        short: "Il vostro sito non si trova sui nostri server. Hosting e dominio sono a vostro nome, e il lavoro può proseguirlo qualcun altro.",
        answer: [
          { type: "p", text: "Alla consegna finale ricevete il codice e le istruzioni, e i contenuti si possono esportare dal CMS. Scegliamo la tecnologia per ogni progetto, per esempio Next.js o Astro. L’offerta la indica, così chi prosegue il lavoro sa che cosa trova." },
          { type: "p", text: "Lo stesso vale se volete lasciarci. Revocate i nostri accessi e non vi serve alcun permesso da parte nostra." },
          { type: "p", text: "Siamo una società giovane, quindi la domanda è legittima. Completate la consegna finale alla messa online, anche se ci affidate la manutenzione." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documenti",
    questions: [
      {
        id: "available-documents",
        question: "Che cosa possiamo richiedere?",
        short: "Un’offerta scritta, dopo la prima chiamata. I dati della nostra società sono pubblici nel registro delle imprese estone.",
        answer: [
          { type: "p", text: [`Cercate il numero ${company.registerNumber} nel registro. Sono pubbliche anche queste pagine del sito: `, links.legalNotice, ", ", links.privacy, " e ", { label: "dichiarazione di accessibilità", href: "/accessibility" }, "."] },
        ],
      },
      {
        id: "missing-question",
        question: "Manca la vostra domanda?",
        short: ["Scrivete a ", links.email, " o inviate la vostra lista di controllo. La compiliamo, compresi i punti che non soddisfiamo."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Per uffici acquisti e protezione dati",
  lead: "Se nella vostra organizzazione qualcuno vuole ordinarci un sito, qui trovate le risposte per acquisti, protezione dei dati, IT e accessibilità.",
  companyLine: `${company.legalName}, n. di registro ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: informazioni per uffici acquisti e protezione dati",
      /** Add the canonical address after this sentence. */
      body: "Questa pagina risponde alle domande su prezzo, hosting, dati personali, accessibilità e consegna finale di un sito web di Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Domande: ${company.email}`,
};
