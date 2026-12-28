import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const horizonGuide: Guide = {
  slug: "horizon-europe-project-website",
  meta: {
    title: "Sito di progetto Horizon Europe: regole e lista di controllo",
    description: "Sito di un progetto Orizzonte Europa: emblema UE, dichiarazione di finanziamento, esclusione della responsabilità e scelte prima della fine del progetto.",
    path: "/guides/horizon-europe-project-website",
  },
  title: "Che cosa serve al sito di un progetto Orizzonte Europa?",
  shortAnswer: "L’emblema dell’UE con la dichiarazione di finanziamento, e la clausola di esclusione della responsabilità dell’articolo 17.3 della vostra convenzione di sovvenzione. Nessuna regola generale impone a ogni progetto un sito proprio, ma il vostro piano di lavoro può prevederlo. In quel caso è vincolante.",
  published: "2026-12-28",
  updated: "2026-12-28",
  sections: [
    {
      id: "required",
      title: "Il sito di progetto è obbligatorio?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Aprite l’allegato 1 della vostra convenzione di sovvenzione e cercate “website”. Se il sito figura tra i risultati da consegnare (deliverable), la data e il contenuto indicati lì valgono per voi." },
      ],
    },
    {
      id: "must-show",
      title: "Che cosa deve mostrare il sito?",
      body: [
        { type: "p", text: legal.euEmblem.text },
        {
          type: "table",
          caption: "Regole di visibilità per il sito web",
          head: ["Elemento", "Regola"],
          rows: [
            ["Emblema dell’UE", "Almeno con la stessa evidenza degli altri loghi. Non modificatelo e non unitelo a un altro logo."],
            ["Dimensione", "Altezza minima 1\u00a0cm, secondo le linee guida sull’emblema"],
            ["Dichiarazione di finanziamento", "Accanto all’emblema, scritta per esteso"],
            ["Esclusione della responsabilità", "Il testo dell’articolo 17.3, con il nome della vostra amministrazione erogatrice"],
            ["Altri loghi dell’UE", "Solo l’emblema può indicare il sostegno dell’UE. Alcuni programmi e imprese comuni richiedono anche il proprio logo."],
          ],
        },
        { type: "p", text: "Consigliamo il piè di pagina di ogni pagina, perché molte persone non vedono mai la pagina iniziale. Se queste regole non sono rispettate, la sovvenzione può essere ridotta." },
      ],
    },
    {
      id: "content",
      title: "Che cosa dovrebbe contenere?",
      body: [
        { type: "p", text: "La convenzione di sovvenzione chiede informazioni che raggiungano diversi destinatari, compreso il pubblico. Non elenca pagine. Per un sito piccolo prevederemmo questo:" },
        {
          type: "list",
          items: [
            "L’obiettivo del progetto in parole semplici, in tre frasi",
            "I partner, con link",
            "Risultati e pubblicazioni, con link al repository",
            "Notizie ed eventi",
            "Un contatto che risponde",
            "Numero della convenzione di sovvenzione, emblema, dichiarazione di finanziamento ed esclusione della responsabilità",
            "Note legali, informativa sulla privacy e, dove la legge lo prevede, una dichiarazione di accessibilità",
          ],
        },
        { type: "p", text: "La pubblicazione dei risultati ha una regola propria: salvo accordi diversi nel vostro consorzio, avvisate gli altri partner almeno 15 giorni prima." },
        { type: "p", text: ["L’accessibilità dipende da chi gestisce il sito. Per i dettagli: ", { label: "quali norme si applicano", href: "/guides/website-accessibility-rules" }, "."] },
      ],
    },
    {
      id: "after",
      title: "Per quanto tempo deve restare online?",
      body: [
        { type: "p", text: "La guida dell’UE alla convenzione di sovvenzione non indica un numero di anni generale. Dice che la gestione del sito può continuare dopo il progetto, se è richiesto. Controllate l’allegato 1 e il vostro bando." },
        { type: "p", text: "Decidete tre cose finché c’è ancora budget: chi paga il dominio, chi installa gli aggiornamenti e chi può spegnere il sito. Un sito semplice si può trasformare in pagine statiche che richiedono poca manutenzione." },
      ],
    },
    {
      id: "cost",
      title: "La sovvenzione può coprirne il costo?",
      body: [
        { type: "p", text: "La comunicazione fa parte del progetto, quindi i suoi costi possono essere ammissibili alle condizioni consuete. Il sito è un acquisto o un subappalto, a seconda di come lo descrive l’allegato 1. Chiedete al vostro ufficio progetti prima di ordinare." },
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Per gli importi: ", { label: "quanto costa il sito di un progetto di ricerca", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "Modello di convenzione di sovvenzione di Orizzonte Europa v1.2, giugno 2026, articolo 17 e allegato 5 (in inglese)", href: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/common/agr-contr/general-mga_horizon-euratom_en.pdf" },
    ...legal.horizonWebsite.sources,
    { label: "Commissione europea: uso dell’emblema dell’UE, linee guida per i destinatari di finanziamenti UE (PDF, in inglese)", href: "https://commission.europa.eu/document/download/3192a0ef-6bda-4e1a-81ca-65ade2ffad73_en?filename=eu-emblem-rules_en.pdf" },
    { label: "Commissione europea: comunicazione e visibilità dell’UE (in inglese)", href: "https://commission.europa.eu/funding-and-tenders/managing-your-project/communicating-and-raising-eu-visibility_en" },
    { label: "Agenzia esecutiva europea per la ricerca: come dare visibilità ai finanziamenti UE (in inglese)", href: "https://rea.ec.europa.eu/communicating-about-your-eu-funded-project/how-acknowledge-eu-funding_en" },
  ],
  sourcesChecked: "2026-12-28",
  related: {
    title: "Un sito per il vostro progetto",
    text: "Prezzi di partenza fissi, consegna finale inclusa.",
    link: { label: "Offerte e prezzi", href: "/pricing" },
  },
};
