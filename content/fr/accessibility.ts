import { project } from "@/lib/project";
import type { Meta, Section } from "../en/types";
import { legal } from "./legal-facts";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Déclaration d’accessibilité",
  description: "La norme suivie pour interfacelab.pro, notre méthode de test, les résultats et les lacunes connues, et comment signaler un obstacle.",
  path: "/accessibility",
};

const sections: Section[] = [
  {
    id: "standard",
    title: "Norme",
    body: [
      { type: "p", text: legal.wcagReference.text },
      { type: "p", text: `Cette déclaration porte sur le site ${company.domain}. Nous la publions volontairement.` },
    ],
  },
  {
    id: "test",
    title: "Comment nous testons",
    body: [
      { type: "p", text: "Notre test est une autoévaluation, réalisée à l’aide d’outils d’IA. Il porte sur chaque page de la version anglaise :" },
      {
        type: "list",
        items: [
          "l’utilisation au clavier seul",
          "l’ordre de lecture et le nom des composants d’interface, relevés dans l’arbre d’accessibilité du navigateur",
          "le zoom à 200 % et à 400 %, et un espacement du texte plus grand",
          "le contraste du texte, des champs et du focus",
          "le réglage qui réduit les animations",
          "un outil de contrôle automatique",
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Résultats et lacunes connues",
    body: [
      { type: "p", text: "Le 25 décembre 2026, nous avons testé toutes les pages de la version anglaise dans Google Chrome, sur une prévisualisation avant la mise en ligne, selon les WCAG 2.2, niveaux A et AA. Le test a révélé une non-conformité, que nous avons corrigée : des termes allemands n’étaient pas balisés comme tels. L’outil de contrôle automatique, axe-core 4.10.3, n’a signalé aucune erreur." },
      { type: "p", text: "Le graphisme a changé ensuite. Le 26 décembre 2026, nous avons répété les contrôles suivants sur toutes les pages de la version anglaise, dans le même navigateur : outil de contrôle automatique, utilisation au clavier, contraste, zoom, texte agrandi et espacement du texte. Plus tard dans la journée, nous avons fait une nouvelle vérification et corrigé quatre points : une erreur du formulaire de contact qui n’était pas toujours annoncée, deux autres termes étrangers non balisés, des noms de colonnes lus deux fois dans les tableaux sur téléphone et une légende difficile à lire en mode de contraste élevé." },
      { type: "p", text: "Les points suivants restent ouverts :" },
      {
        type: "list",
        items: [
          "Nous n’avons pas encore testé avec un véritable lecteur d’écran, et aucune personne handicapée n’a participé aux tests.",
          "Nous n’avons pas encore testé dans Safari, dans Firefox ni sur de vrais téléphones.",
          ...(project ? [project.texts.picturesNote] : []),
          "Le formulaire de contact nécessite un logiciel de messagerie. Si vous n’en avez pas, vous pouvez copier l’adresse e-mail et votre texte. Les boutons de copie nécessitent JavaScript, mais l’adresse est toujours affichée sur la page.",
        ],
      },
      { type: "p", text: "Un tel test ne peut pas déceler tous les obstacles. Nous n’affirmons donc pas que ce site est entièrement conforme à la norme." },
    ],
  },
  {
    id: "report",
    title: "Signaler un problème",
    body: [
      { type: "p", text: ["Écrivez à ", links.email, ". Indiquez-nous la page concernée, ce que vous vouliez faire et le navigateur ou la technologie d’assistance que vous utilisez. Nous vous dirons ce que nous pouvons corriger. Si vous avez besoin du contenu plus tôt, nous vous l’enverrons sous une autre forme."] },
      { type: "p", text: "Le formulaire de contact ouvre votre logiciel de messagerie. Si cela ne fonctionne pas pour vous, utilisez directement l’adresse e-mail." },
    ],
  },
  {
    id: "company",
    title: "Qui publie ce site",
    body: [{ type: "p", text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}.` }],
  },
];

export const accessibility = {
  meta,
  title: "Déclaration d’accessibilité",
  lead: "Si quelque chose ne fonctionne pas pour vous sur ce site, dites-le-nous.",
  updated: "2026-12-26",
  sections,
};
