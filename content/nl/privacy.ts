import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Privacyverklaring",
  description: "Deze website plaatst geen cookies en gebruikt geen analysetools. Wat de hostingprovider en onze mailbox verwerken, op welke rechtsgrond, en uw rechten.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "In het kort",
    body: [
      {
        type: "list",
        items: [
          "Deze website plaatst geen cookies en slaat niets op uw apparaat op.",
          "De website gebruikt geen analysetools en laadt niets van websites van andere bedrijven.",
          "De hostingprovider verwerkt uw IP-adres, omdat hij zonder dat adres geen pagina kan leveren.",
          "Schrijft u ons, dan gebruiken we wat u stuurt om u te antwoorden.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Wie verantwoordelijk is",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, vertegenwoordigd door ${company.representative}. E-mail: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Als u deze website bezoekt",
    body: [
      { type: "p", text: "Uw browser stuurt technische gegevens naar de server: uw IP-adres, de datum en tijd, de opgevraagde pagina en het type browser en besturingssysteem. De hostingprovider heeft deze gegevens nodig om de pagina te leveren en aanvallen te herkennen." },
      { type: "p", text: "De rechtsgrond is ons gerechtvaardigd belang bij een werkende en veilige website, artikel 6, lid 1, onder f), AVG." },
      { type: "p", text: ["Deze website wordt gehost door Cloudflare, Inc., 101 Townsend St., San Francisco, VS. Cloudflare levert elke pagina vanuit een van zijn datacenters, meestal een datacenter bij u in de buurt. Uw gegevens kunnen daardoor buiten de Europese Economische Ruimte worden verwerkt, ook in de VS. Een verwerkersovereenkomst maakt deel uit van de voorwaarden van Cloudflare. Voor doorgifte naar de VS baseert Cloudflare zich op het EU-VS-kader voor gegevensbescherming (Data Privacy Framework), en op de standaardcontractbepalingen van de EU als dat kader niet van toepassing is. ", { label: "Verwerkersovereenkomst van Cloudflare (in het Engels)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "We houden zelf geen serverlogs bij. Cloudflare toont ons totalen, zoals het aantal verzoeken en de landen waar ze vandaan komen." },
    ],
  },
  {
    id: "form",
    title: "Als u het contactformulier gebruikt",
    body: [
      { type: "p", text: "Het formulier werkt alleen in uw browser. Het zet uw invoer in een e-mail en opent uw mailprogramma. Wij ontvangen niets totdat u die e-mail zelf verstuurt." },
    ],
  },
  {
    id: "email",
    title: "Als u ons een e-mail stuurt",
    body: [
      { type: "p", text: "We verwerken uw adres, uw naam en uw bericht om u te antwoorden en, als u dat wilt, een offerte voor te bereiden. Onze mailprovider verwerkt deze berichten voor ons." },
      { type: "p", text: ["Onze mailprovider is Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Cyprus. Een verwerkersovereenkomst maakt deel uit van de voorwaarden. Hostinger schakelt voor zijn diensten andere bedrijven in. Als gegevens de Europese Economische Ruimte verlaten, gelden volgens de overeenkomst de standaardcontractbepalingen van de EU. ", { label: "Verwerkersovereenkomst van Hostinger (in het Engels)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "De rechtsgrond is artikel 6, lid 1, onder b), AVG als uw bericht over een contract of offerte gaat. In andere gevallen is het ons gerechtvaardigd belang om u te antwoorden, artikel 6, lid 1, onder f), AVG." },
      { type: "p", text: "We verwijderen aanvragen als ze zijn afgehandeld en geen wet ons verplicht ze te bewaren. Contracten en facturen bewaren we zo lang als de wet voorschrijft." },
    ],
  },
  {
    id: "links",
    title: "Links naar andere websites",
    body: [
      { type: "p", text: "Andere websites ontvangen pas gegevens als u een link ernaartoe volgt. Dan gelden hun eigen privacyregels." },
    ],
  },
  {
    id: "rights",
    title: "Uw rechten",
    body: [
      { type: "p", text: "U kunt ons vragen om inzage in uw gegevens, om rectificatie of verwijdering, om beperking van de verwerking en om een kopie in een gangbaar formaat. U kunt bezwaar maken tegen verwerking op grond van ons gerechtvaardigd belang. Een e-mail is genoeg." },
      { type: "p", text: ["U kunt ook een klacht indienen bij een toezichthoudende autoriteit, bijvoorbeeld in het land waar u woont. In Estland is dat de ", { label: "gegevensbeschermingsinspectie (Andmekaitse Inspektsioon, in het Engels)", href: "https://www.aki.ee/en" }, "."] },
      { type: "p", text: "U hoeft ons geen gegevens te geven, maar zonder antwoordadres kunnen we niet antwoorden. We nemen geen geautomatiseerde besluiten over u." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Privacyverklaring",
  lead: "Wat er met uw gegevens gebeurt als u deze website leest of ons schrijft.",
  updated: "2026-12-28",
  languageChoice: "Als u de startpagina opent, kiest de server de taal op basis van uw browser en uw land. De server slaat deze gegevens niet op.",
  sections,
};
