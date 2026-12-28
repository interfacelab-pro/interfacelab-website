import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Informativa sulla privacy",
  description: "Questo sito non usa cookie né strumenti di analisi. Quali dati trattano hosting e posta elettronica, su quale base giuridica, e i vostri diritti.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "In breve",
    body: [
      {
        type: "list",
        items: [
          "Questo sito non usa cookie e non salva nulla sul vostro dispositivo.",
          "Non usa strumenti di analisi e non carica nulla dai siti di altre aziende.",
          "Il fornitore di hosting tratta il vostro indirizzo IP, perché senza di esso non può trasmettere le pagine.",
          "Se ci scrivete, usiamo ciò che inviate per rispondervi.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Titolare del trattamento",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, rappresentata da ${company.representative}. Email: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Quando visitate questo sito",
    body: [
      { type: "p", text: "Il vostro browser invia al server dati tecnici: indirizzo IP, data e ora, pagina richiesta, tipo di browser e di sistema operativo. Il fornitore di hosting ne ha bisogno per trasmettere la pagina e per individuare attacchi." },
      { type: "p", text: "La base giuridica è il nostro legittimo interesse a un sito funzionante e sicuro, articolo 6, paragrafo 1, lettera f), del GDPR." },
      { type: "p", text: ["Questo sito è ospitato da Cloudflare, Inc., 101 Townsend St., San Francisco, USA. Cloudflare trasmette ogni pagina da uno dei suoi centri dati, di solito uno vicino a voi. I vostri dati possono quindi essere trattati fuori dallo Spazio economico europeo, anche negli USA. Un accordo sul trattamento dei dati fa parte delle condizioni di Cloudflare. Per i trasferimenti negli USA Cloudflare si basa sul quadro UE-USA per la protezione dei dati personali (Data Privacy Framework) e, se questo non si applica, sulle clausole contrattuali tipo dell’UE. ", { label: "Accordo sul trattamento dei dati di Cloudflare (in inglese)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "Da parte nostra non conserviamo log del server. Cloudflare ci mostra dati complessivi, come il numero di richieste e i paesi da cui provengono." },
    ],
  },
  {
    id: "form",
    title: "Quando usate il modulo di contatto",
    body: [
      { type: "p", text: "Il modulo funziona solo nel vostro browser. Inserisce i vostri dati in un’email e apre il vostro programma di posta. Non riceviamo nulla finché non inviate voi quell’email." },
    ],
  },
  {
    id: "email",
    title: "Quando ci inviate un’email",
    body: [
      { type: "p", text: "Trattiamo il vostro indirizzo, il vostro nome e il vostro messaggio per rispondervi e, se lo desiderate, per preparare un’offerta. Il nostro fornitore di posta elettronica tratta questi messaggi per nostro conto." },
      { type: "p", text: ["Il nostro fornitore di posta elettronica è Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Cipro. Un accordo sul trattamento dei dati fa parte delle sue condizioni. Hostinger si avvale di altre aziende per i suoi servizi. Se i dati escono dallo Spazio economico europeo, l’accordo applica le clausole contrattuali tipo dell’UE. ", { label: "Accordo sul trattamento dei dati di Hostinger (in inglese)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "La base giuridica è l’articolo 6, paragrafo 1, lettera b), del GDPR se il vostro messaggio riguarda un contratto o un’offerta. Negli altri casi è il nostro legittimo interesse a rispondervi, articolo 6, paragrafo 1, lettera f), del GDPR." },
      { type: "p", text: "Cancelliamo le richieste quando sono concluse e nessuna legge ci impone di conservarle. Contratti e fatture si conservano per i periodi previsti dalla legge." },
    ],
  },
  {
    id: "links",
    title: "Link ad altri siti",
    body: [
      { type: "p", text: "Altri siti ricevono dati solo quando seguite un link che vi porta lì. Da quel momento valgono le loro regole sulla privacy." },
    ],
  },
  {
    id: "rights",
    title: "I vostri diritti",
    body: [
      { type: "p", text: "Potete chiederci l’accesso ai vostri dati, la loro rettifica o cancellazione, la limitazione del trattamento e una copia in un formato di uso comune. Potete opporvi a un trattamento basato sul nostro legittimo interesse. Basta un’email." },
      { type: "p", text: ["Potete anche presentare reclamo a un’autorità di controllo, per esempio quella del luogo in cui vivete. In Estonia è l’", { label: "Ispettorato per la protezione dei dati (Andmekaitse Inspektsioon)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "Non siete tenuti a fornirci dati, ma senza un indirizzo a cui scrivere non possiamo rispondervi. Non prendiamo decisioni automatizzate che vi riguardano." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Informativa sulla privacy",
  lead: "Che cosa succede ai vostri dati quando leggete questo sito o ci scrivete.",
  updated: "2026-12-28",
  languageChoice: "Quando aprite la pagina iniziale, il server legge la lingua del vostro browser e il vostro paese per scegliere la lingua del sito. Non salva questi dati.",
  sections,
};
