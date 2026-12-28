import { project } from "@/lib/project";
import type { Meta } from "../en/types";
import { company, links, prices } from "./shared";

const meta: Meta = {
  title: "À propos d’InterfaceLab OÜ",
  description: "Interface Lab est la marque d’InterfaceLab OÜ, société estonienne immatriculée en mars 2026. Qui nous sommes et quand choisir un autre prestataire.",
  path: "/about",
};

export const about = {
  meta,
  title: "La recherche mérite de meilleurs sites web",
  lead: "Nous voulons que vos résultats soient trouvés, lus et utilisés. Conception, code, accessibilité et IA : une seule équipe s’en charge.",

  people: {
    id: "people",
    title: "Qui est responsable",
    name: company.representative,
    role: company.representativeRole,
  },
  size: { id: "size", text: "Nous menons un projet du premier appel au site achevé, et vous en suivez l’avancement chaque semaine. S’il faut une compétence de plus, nous faisons appel à un spécialiste. L’offre indique son nom, et nous restons responsables du résultat." },

  howWeWork: {
    id: "how-we-work",
    title: "Ce que vous pouvez attendre de nous",
    items: [
      { title: "Par écrit", text: "Périmètre, prix et décisions." },
      { title: "Chaque semaine", text: "Un court rapport : fait, à venir, à fournir." },
      { title: "Avec une porte de sortie", text: "Le mode d’emploi se complète au fil du projet." },
      { title: "Avec moins de pages", text: "Moins de contenu à tenir à jour." },
    ],
  },

  notAFit: {
    id: "not-a-fit",
    title: "Quand choisir un autre prestataire",
    items: [
      { title: "La page de projet gratuite de votre université suffit", text: "Utilisez-la." },
      { title: `Votre budget est très inférieur à ${prices.project}`, text: "Prenez un modèle prêt à l’emploi." },
      { title: "Il vous faut des références nominatives", text: project?.texts.aboutReferences ?? "Nous ne pouvons pas divulguer le nom de nos clients." },
      { title: "TYPO3 est imposé", text: "Choisissez un spécialiste." },
    ],
  },

  company: {
    id: "company",
    title: "La société",
    text: `${company.brand} est la marque d’${company.legalName}, société immatriculée en Estonie sous le n° ${company.registerNumber}. Elle réalise des sites web à prix ferme pour des projets et des instituts de recherche, à partir de ${prices.project} HT.`,
    facts: [
      { label: "Immatriculation", value: company.registeredOn },
      { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
    ],
    link: links.legalNotice,
  },
  location: { id: "location", text: "Votre cocontractant est une société établie dans l’UE." },

  closing: { title: "Parlez-nous de votre projet", action: links.contact },
};
