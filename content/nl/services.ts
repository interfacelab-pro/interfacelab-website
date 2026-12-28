import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Website voor onderzoek: ontwerp, bouw en onderhoud",
  description: "Wat we doen voor onderzoeksprojecten en instituten: webdesign, ontwikkeling, toegankelijkheid, onderhoud, migratie en apps voor Android en iOS.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration" | "apps";
  title: string;
  text: string;
  /** A condition that must stay visible. */
  limit?: string;
  receive: string;
  link?: Link;
  /** Folded. */
  details: RichText;
  need: string;
};

const items: Service[] = [
  {
    id: "design",
    title: "Ontwerp",
    text: "Acht partners sturen acht logo’s en een map vol teksten. Wij brengen er orde in en ontwerpen daarna elk paginatype.",
    receive: "paginastructuur en goedgekeurde ontwerpen.",
    details: "Eerst zoeken we uit wie de website bezoekt en wat die mensen zoeken. De ontwerpen zijn er voor telefoon en computer. Vanaf de Instituutswebsite ontvangt u ook een logo en een huisstijlhandboek.",
    need: "één persoon die alle opmerkingen verzamelt en beslist.",
  },
  {
    id: "build",
    title: "Bouw",
    text: "Uw team moet een nieuwsbericht kunnen plaatsen zonder een ontwikkelaar te bellen. We kiezen de techniek en het contentmanagementsysteem (CMS) die bij uw project passen.",
    receive: "de website, de code, instructies en een training.",
    details: "Voor de techniek zijn Next.js en Astro twee van de mogelijkheden. Het CMS kan Sanity zijn, een ander product of een systeem dat we voor u bouwen. Het heeft velden voor nieuws, personen, evenementen en publicaties. De opmaak blijft intact, ook als veel mensen aan de website werken.",
    need: "teksten of notities, beeld en één toekomstige redacteur die het systeem vroeg uitprobeert.",
  },
  {
    id: "accessibility",
    title: "Toegankelijkheid",
    text: "Een toegankelijkheidsverklaring moet op feiten berusten. We testen de gebouwde pagina’s met toetsenbord, schermlezer en een automatisch testprogramma.",
    receive: "een rapport met datum, methode en open punten.",
    details: [
      "De feiten zijn: wat er is getest, wanneer, en wat er nog openstaat. Contrast en structuur controleren we al eerder, in het ontwerp. ",
      { label: "Hoe we toegankelijkheid testen", href: "/procurement#accessibility" },
    ],
    need: "de regels die voor uw organisatie gelden, bevestigd door uw juridische afdeling.",
  },
  {
    id: "maintenance",
    title: "Onderhoud",
    text: "De subsidie loopt af, maar de website blijft online. Wij installeren updates, bewaken de website en doen kleine wijzigingen.",
    receive: "een onderhoudscontract, of werk per uur.",
    link: { label: "Prijzen voor onderhoud", href: "/pricing#maintenance" },
    details: "Kan uw IT-afdeling dit zelf, laat het dan aan die afdeling over.",
    need: "de naam van de persoon die na het project voor de website verantwoordelijk is.",
  },
  {
    id: "migration",
    title: "Migratie",
    text: "Niemand ondersteunt het oude systeem, of niemand heeft het wachtwoord. Wij zetten de afgesproken pagina’s over en leiden de oude links door.",
    limit: "Inbegrepen in alle drie de pakketten.",
    receive: "een overzicht van de pagina’s, overgezette content en doorverwijzingen.",
    details: [
      "We maken een lijst van de bestaande pagina’s en spreken met u af wat blijft. Hebt u het oude adres in beheer, dan komen links naar overgezette pagina’s op de nieuwe pagina’s uit. In de offerte staat hoeveel pagina’s we overzetten. ",
      { label: "Wat elk pakket bevat", href: "/pricing#included" },
    ],
    need: "toegang tot de oude website of de hosting ervan, en een besluit over wat weg mag. Is er geen toegang, dan zoeken we eerst een andere weg.",
  },
  {
    id: "apps",
    title: "Apps",
    text: "Sommige projecten hebben naast de website een app nodig, bijvoorbeeld om zonder verbinding gegevens te verzamelen. We bouwen die voor Android en iOS.",
    limit: "Een aanvulling op uw website, met een aparte offerte.",
    receive: "de app, de code en instructies.",
    link: { label: "Vragen naar een app", href: "/contact?offer=app#form" },
    details: [
      "Vaak is een goede website genoeg, en dan zeggen we dat ook. Een app helpt bij offline werken, bij het gebruik van sensoren of bij terugkerende taken voor deelnemers. App en website kunnen hetzelfde CMS gebruiken. ",
      { label: "Wat u moet weten voordat u een app bestelt", href: "/procurement#apps" },
    ],
    need: "een beschrijving van wat mensen met de app moeten kunnen doen, en accounts bij Apple en Google op naam van uw organisatie.",
  },
];

export const services = {
  meta,
  title: "Wat we doen voor projecten en instituten",
  lead: "Elke dienst levert iets op wat van u blijft.",
  labels: { receive: "U ontvangt:", need: "Wij hebben van u nodig:", fold: "Details en uw aandeel" },
  items,
  closing: { title: "Bekijk wat het kost", action: buttons.seePrices },
};
