import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "Chi siamo: InterfaceLab OÜ",
  description: "Interface Lab è InterfaceLab OÜ, società estone registrata a marzo 2026. Chi siamo, come lavoriamo e quando conviene scegliere un altro fornitore.",
  path: "/about",
};

export const about = {
  meta,
  title: "La ricerca merita siti web migliori",
  lead: "Vogliamo che i vostri risultati siano trovati, letti e usati. Design, codice, accessibilità e IA vengono da un unico team.",

  people: {
    id: "people",
    title: "Chi è responsabile",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "Seguiamo un progetto dalla prima chiamata al sito finito, e ogni settimana ne vedete i progressi. Quando serve una competenza specialistica in più, coinvolgiamo chi la possiede. L’offerta ne indica il nome, e del risultato rispondiamo sempre noi." },

  howWeWork: {
    id: "how-we-work",
    title: "Che cosa potete aspettarvi",
    items: [
      { title: "Per iscritto", text: "Prestazioni, prezzo e decisioni." },
      { title: "Ogni settimana", text: "Un breve rapporto: lavoro svolto, prossimi passi, che cosa serve." },
      { title: "Con una via d’uscita", text: "Le istruzioni per la consegna crescono con il progetto." },
      { title: "Con meno pagine", text: "Meno da tenere aggiornato." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Quando scegliere qualcun altro",
    items: [
      { title: "Vi basta la pagina di progetto gratuita della vostra università", text: "Usatela." },
      { title: `Il vostro budget è molto inferiore a ${prices.project}`, text: "Scegliete un modello pronto." },
      { title: "Vi servono referenze nominative", text: project?.texts.aboutReferences ?? "Non possiamo rivelare i nomi dei clienti." },
      { title: "TYPO3 è obbligatorio", text: "Scegliete chi ne è specialista." },
    ],
  },

  company: {
    id: "company",
    title: "La società",
    text: `${company.brand} è il marchio di ${company.legalName}, registrata in Estonia con il n.\u00a0${company.registerNumber}. Realizza siti web a prezzo fisso per progetti e istituti di ricerca, da ${prices.project} netti.`,
    facts: [
      { label: "Data di registrazione", value: company.registeredOn },
      { label: "Indirizzo", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "Il contratto è con una società dell’UE." },

  closing: { title: "Parlateci del vostro progetto", action: links.contact },
};
