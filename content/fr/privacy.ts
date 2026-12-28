import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Confidentialité",
  description: "Ce site ne dépose aucun cookie et ne mesure pas l’audience. Ce que traitent l’hébergeur et notre messagerie, sur quelle base juridique, et vos droits.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "En bref",
    body: [
      {
        type: "list",
        items: [
          "Ce site ne dépose aucun cookie et n’enregistre rien sur votre appareil.",
          "Il n’utilise aucune mesure d’audience et ne charge rien depuis les sites d’autres sociétés.",
          "L’hébergeur traite votre adresse IP, sans laquelle il ne peut pas transmettre la page.",
          "Si vous nous écrivez, nous utilisons ce que vous envoyez pour vous répondre.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Responsable du traitement",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, représentée par ${company.representative}. E-mail : `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Lorsque vous consultez ce site",
    body: [
      { type: "p", text: "Votre navigateur transmet des données techniques au serveur : votre adresse IP, la date et l’heure, la page demandée, ainsi que le type de navigateur et de système d’exploitation. L’hébergeur a besoin de ces données pour transmettre la page et détecter les attaques." },
      { type: "p", text: "La base juridique est notre intérêt légitime à disposer d’un site sûr et en état de marche, article 6, paragraphe 1, point f), du RGPD." },
      { type: "p", text: ["Ce site est hébergé par Cloudflare, Inc., 101 Townsend St., San Francisco, États-Unis. Cloudflare fournit chaque page depuis l’un de ses centres de données, en général proche de vous. Vos données peuvent donc être traitées en dehors de l’Espace économique européen, y compris aux États-Unis. Un contrat de sous-traitance RGPD fait partie des conditions de Cloudflare. Pour les transferts vers les États-Unis, Cloudflare s’appuie sur le cadre de protection des données UE-États-Unis et, si ce cadre ne s’applique pas, sur les clauses contractuelles types de l’UE. ", { label: "Contrat de sous-traitance RGPD de Cloudflare (en anglais)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "Nous ne tenons pas nous-mêmes de journaux de serveur. Cloudflare nous montre des totaux, comme le nombre de requêtes et les pays d’où elles proviennent." },
    ],
  },
  {
    id: "form",
    title: "Lorsque vous utilisez le formulaire de contact",
    body: [
      { type: "p", text: "Le formulaire fonctionne uniquement dans votre navigateur. Il reporte votre saisie dans un e-mail et ouvre votre messagerie. Nous ne recevons rien tant que vous n’avez pas envoyé cet e-mail vous-même." },
    ],
  },
  {
    id: "email",
    title: "Lorsque vous nous envoyez un e-mail",
    body: [
      { type: "p", text: "Nous traitons votre adresse, votre nom et votre message pour vous répondre et, si vous le souhaitez, pour préparer une offre. Notre fournisseur de messagerie traite ces messages pour notre compte." },
      { type: "p", text: ["Notre fournisseur de messagerie est Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chypre. Un contrat de sous-traitance RGPD fait partie de ses conditions. Hostinger fait appel à d’autres sociétés pour ses services. Si des données quittent l’Espace économique européen, le contrat prévoit l’application des clauses contractuelles types de l’UE. ", { label: "Contrat de sous-traitance RGPD de Hostinger (en anglais)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "La base juridique est l’article 6, paragraphe 1, point b), du RGPD si votre message concerne un contrat ou une offre. Sinon, c’est notre intérêt légitime à vous répondre, article 6, paragraphe 1, point f), du RGPD." },
      { type: "p", text: "Nous supprimons les demandes une fois traitées, si aucune loi ne nous oblige à les conserver. Les contrats et les factures sont conservés pendant les durées prévues par la loi." },
    ],
  },
  {
    id: "links",
    title: "Liens vers d’autres sites",
    body: [
      { type: "p", text: "Les autres sites ne reçoivent des données que si vous suivez un lien vers eux. Leurs propres règles de confidentialité s’appliquent alors." },
    ],
  },
  {
    id: "rights",
    title: "Vos droits",
    body: [
      { type: "p", text: "Vous pouvez nous demander l’accès à vos données, leur rectification ou leur effacement, la limitation du traitement et une copie dans un format courant. Vous pouvez vous opposer à un traitement fondé sur notre intérêt légitime. Un e-mail suffit." },
      { type: "p", text: ["Vous pouvez aussi introduire une réclamation auprès d’une autorité de contrôle, par exemple celle de votre lieu de résidence. En Estonie, il s’agit de l’", { label: "Inspection de la protection des données (Andmekaitse Inspektsioon, site en anglais)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "Rien ne vous oblige à nous fournir des données, mais nous ne pouvons pas vous répondre sans adresse de réponse. Nous ne prenons aucune décision automatisée à votre sujet." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Confidentialité",
  lead: "Ce que deviennent vos données lorsque vous lisez ce site ou nous écrivez.",
  updated: "2026-12-28",
  languageChoice: "Lorsque vous ouvrez la page d’accueil, le serveur lit la langue de votre navigateur et votre pays pour choisir la langue du site. Il n’enregistre pas ces informations.",
  sections,
};
