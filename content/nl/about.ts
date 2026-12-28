import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "Over InterfaceLab OÜ",
  description: "Interface Lab is InterfaceLab OÜ, een Ests bedrijf, ingeschreven in maart 2026. Wie we zijn, hoe we werken en wanneer u beter een ander kiest.",
  path: "/about",
};

export const about = {
  meta,
  title: "Onderzoek verdient betere websites",
  lead: "Wij willen dat uw resultaten worden gevonden, gelezen en gebruikt. Ontwerp, code, toegankelijkheid en AI komen van één team.",

  people: {
    id: "people",
    title: "Wie verantwoordelijk is",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "We begeleiden een project van het eerste gesprek tot de voltooide website, en u ziet elke week de voortgang. Is er nog een specialist nodig, dan schakelen we die in. De offerte vermeldt wie dat is, en wij blijven verantwoordelijk voor het resultaat." },

  howWeWork: {
    id: "how-we-work",
    title: "Wat u kunt verwachten",
    items: [
      { title: "Schriftelijk", text: "Omvang, prijs en besluiten." },
      { title: "Elke week", text: "Een kort verslag: wat klaar is, wat volgt, wat nodig is." },
      { title: "Overdraagbaar", text: "De overdrachtsinstructies groeien mee met het project." },
      { title: "Met minder pagina’s", text: "Minder om actueel te houden." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Wanneer u beter een ander kiest",
    items: [
      { title: "De gratis projectpagina van uw universiteit volstaat", text: "Gebruik die." },
      { title: `Uw budget ligt ver onder ${prices.project}`, text: "Neem een sjabloon." },
      { title: "U hebt referenties met naam nodig", text: project?.texts.aboutReferences ?? "Wij kunnen geen namen van klanten bekendmaken." },
      { title: "TYPO3 is verplicht", text: "Neem een specialist." },
    ],
  },

  company: {
    id: "company",
    title: "Het bedrijf",
    text: `${company.brand} is het merk van ${company.legalName}, in Estland ingeschreven onder nr. ${company.registerNumber}. Het bouwt websites voor onderzoeksprojecten en instituten tegen een vaste prijs, vanaf ${prices.project} exclusief btw.`,
    facts: [
      { label: "Ingeschreven op", value: company.registeredOn },
      { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "U sluit een contract met een bedrijf binnen de EU." },

  closing: { title: "Vertel ons over uw project", action: links.contact },
};
