import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Leverancier onderzoekswebsite: inkoop en privacy",
  description: "Leverancier, prijzen, hosting, persoonsgegevens, verwerkersovereenkomst, toegankelijkheid, updates, eigendom en exit. Om door te sturen of te printen.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "Met wie sluiten we een contract?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. Registratienr. ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "Wat kost het?",
    answer: `Een Projectwebsite kost vanaf ${prices.project}, een Instituutswebsite vanaf ${prices.institute}, een Platform vanaf ${prices.platform}. Alles exclusief btw.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Volgens welke toegankelijkheidsnorm werkt u?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Leverancier",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `${company.legalName} (osaühing), een besloten vennootschap naar Ests recht. Interface Lab is de merknaam.`,
        facts: [
          { label: "Register", value: `${company.registerName}, nr. ${company.registerNumber}` },
          { label: "Ingeschreven op", value: company.registeredOn },
          { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Vertegenwoordigd door", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Wie doet het werk?",
        short: "Ons eigen team ontwerpt, bouwt en test. Is er nog een specialist nodig, dan schakelen we die in. De offerte vermeldt uw contactpersoon, wie waarvoor verantwoordelijk is en eventuele onderaannemers.",
        answer: [
          { type: "p", text: `U sluit alleen een contract met ${company.legalName}. We controleren het werk van de specialist en zijn ervoor verantwoordelijk alsof het ons eigen werk is.` },
          { type: "p", text: "De verantwoordelijkheden in de offerte gaan over ontwerp, ontwikkeling en toegankelijkheidstests." },
        ],
      },
      {
        id: "references",
        question: "Welke referenties hebt u?",
        short:
          project?.texts.referencesShort ??
          "Wij kunnen geen namen van klanten bekendmaken. Ons eerdere werk was voor publiek gefinancierd onderzoek: ontwerp en bouw van websites, een CMS en presentatiemateriaal.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "Het werk omvatte:" },
          {
            type: "list",
            items: [
              "Ontwerp en bouw van websites",
              "Code op GitHub met versiegeschiedenis, publicatie via Vercel",
              "Sanity als CMS, ingericht voor de mensen die ermee werken",
              "Presentatiebrochure, met een sjabloon",
            ],
          },
          { type: "p", text: `Het bedrijf is ingeschreven op ${company.registeredOn}. We kunnen geen omzet over eerdere jaren aantonen en we beroepen ons niet op certificaten. Vereist uw procedure een van beide, dan komen we niet in aanmerking.` },
        ],
      },
      {
        id: "insurance",
        question: "Bent u verzekerd?",
        short: `Nee. ${company.legalName} heeft op dit moment geen bedrijfsaansprakelijkheidsverzekering. Eist u die, laat het ons dan vóór de offerte weten.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Prijzen en betaling",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Andere prijzen, exclusief btw",
            head: ["Post", "Prijs"],
            rows: [
              ["Technische beoordeling van een bestaande website", prices.review],
              ["Werk buiten de afgesproken omvang", `${prices.hourly} per uur`],
              ["Onderhoud, Care", `${prices.careMonth} per maand (${prices.careYear} per jaar)`],
              ["Onderhoud, Care Plus", `vanaf ${prices.carePlusMonth} per maand (vanaf ${prices.carePlusYear} per jaar)`],
            ],
          },
          { type: "p", text: ["De offerte vermeldt een vaste prijs, met ontwerp en bouw als aparte posten. Inbegrepen, in de hoeveelheden die in de offerte staan: schrijven en vertalen, oude content overzetten, toegankelijke pdf’s en onze toegankelijkheidsaudit. Niet inbegrepen: foto’s, video, betaald beeld en betaalde lettertypen, Duitse gebarentaal en vereenvoudigd Duits (Leichte Sprache), juridische teksten en de kosten voor hosting, domein en licenties. ", { label: "Vergelijk de drie pakketten", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Kunt u ook een app bouwen?",
        short: "Ja, voor Android en iOS, als uw websiteproject er een nodig heeft. We maken er een aparte offerte voor.",
        answer: [
          { type: "p", text: "Veel projecten hebben alleen een goede website nodig. Een app kan zinvol zijn om offline te werken, sensoren te gebruiken of deelnemers terugkerende taken te geven." },
          { type: "p", text: "De accounts bij Apple en Google horen van uw organisatie te zijn, niet van ons. Apple rekent 99 dollar per jaar en Google eenmalig 25 dollar. Sommige overheden, onderwijsinstellingen en non-profitorganisaties kunnen bij Apple vrijstelling van de kosten krijgen. Elke store beslist zelf of een app wordt toegelaten." },
          { type: "p", text: "Overheidsinstanties moeten in de regel ook hun apps toegankelijk maken en daarvoor een aparte toegankelijkheidsverklaring publiceren. In onze offerte voor de app staat hoe we die testen." },
          { type: "p", text: "Een app kan persoonsgegevens verzamelen, en pushberichten lopen meestal via Apple of Google. Betrek uw functionaris voor gegevensbescherming er daarom vroeg bij." },
          { type: "p", text: "Beide stores verhogen regelmatig hun technische eisen. Reken op updates na de lancering en bepaal wat er na afloop van het project met de app gebeurt. Onze onderhoudscontracten gelden voor websites. Het onderhoud van een app spreken we apart af." },
        ],
      },
      {
        id: "vat",
        question: "Is de btw inbegrepen?",
        short: `Nee. Alle prijzen zijn exclusief btw. ${company.legalName} heeft op dit moment geen btw-nummer.`,
        answer: [
          { type: "p", text: "In de offerte staat hoe de btw voor uw organisatie en land wordt behandeld." },
        ],
      },
      {
        id: "payment",
        question: "Wanneer betalen we?",
        short: "Publieke instellingen en gesubsidieerde projecten betalen na acceptatie van elk onderdeel. Private organisaties betalen 70% vóór de lancering, inclusief een aanbetaling.",
        answer: [
          { type: "p", text: "Voor publieke instellingen en gesubsidieerde projecten: 40% voor het ontwerp, 40% voor de bouw en 20% na de lancering." },
          { type: "p", text: "Voor private organisaties: 30% bij opdracht, 40% bij goedkeuring van het ontwerp en 30% bij de lancering." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "Hoelang duurt het?",
        short: "De schriftelijke offerte bevat een planning rond uw lanceringsdatum.",
        answer: [
          { type: "p", text: "Twee dingen hebben de meeste invloed: wanneer uw teksten en beelden binnenkomen, en hoe snel uw partners akkoord geven." },
        ],
      },
      {
        id: "scope-changes",
        question: "Wat als de omvang verandert?",
        short: `Voor wijzigingen krijgt u eerst een schriftelijke prijsopgave, tegen ${prices.hourly} per uur exclusief btw. Zonder uw schriftelijke akkoord blijven omvang en prijs gelijk.`,
      },
      {
        id: "defects",
        question: "Wat als het resultaat afwijkt van de offerte?",
        short: "Interface Lab herstelt eigen gebreken gratis, tot minstens 30 dagen na de lancering.",
        answer: [
          { type: "p", text: "De precieze termijn staat in de offerte. Daarin staan ook de acceptatiecriteria waaraan beide partijen toetsen. Uw wettelijke rechten blijven onverminderd gelden." },
        ],
      },
      {
        id: "cancellation",
        question: "Kunnen we tijdens het project annuleren?",
        short: "Ja. De kosten hangen af van de fase en van uw betalingsschema.",
        answer: [
          { type: "p", text: `Publieke instellingen en gesubsidieerde projecten betalen de geaccepteerde onderdelen, plus de uren die al aan het volgende onderdeel zijn gewerkt, tegen ${prices.hourly} per uur.` },
          { type: "p", text: `Andere private organisaties die annuleren voordat ze het ontwerp goedkeuren, verliezen de aanbetaling van 30%. Meer brengen we niet in rekening. Na de goedkeuring factureren we alle uren die sinds de opdracht zijn gewerkt, tegen ${prices.hourly} per uur, en trekken we alles af wat u hebt betaald, ook de aanbetaling. In totaal betaalt u nooit meer dan de afgesproken prijs.` },
          { type: "p", text: `Voorbeeld: een Projectwebsite kost ${prices.project} exclusief btw en u hebt €\u00a01.350 aanbetaald. U annuleert na goedkeuring van het ontwerp, vóór de tweede betaling. We hebben 40 uur gewerkt, dat is €\u00a03.400. We trekken de €\u00a01.350 af en u betaalt €\u00a02.050.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hosting en persoonsgegevens",
    questions: [
      {
        id: "hosting",
        question: "Waar wordt de website gehost?",
        short: "Op de servers van een hostingprovider die we samen met u kiezen. Moet de website in de EU blijven, dan gebruiken we een Europese hostingprovider.",
        answer: [
          { type: "p", text: "Zonder EU-eis is Cloudflare een sterke optie. Het beschermt tegen DDoS-aanvallen en versleutelt elke verbinding. Het levert pagina’s vanuit datacenters in meer dan 300 steden, zodat ze ook voor partners in andere landen snel laden. Het is gecertificeerd volgens ISO 27001. Cloudflare is een Amerikaans bedrijf, en gegevens kunnen buiten de EU worden verwerkt." },
          { type: "p", text: "Schrijven uw regels hosting in de EU voor, dan gebruiken we een Europese aanbieder met een datacenter in de EU, of uw eigen servers. De offerte vermeldt de aanbieder en de locatie, zodat u beide kent voordat u tekent." },
          { type: "p", text: "Dit gaat over de hostingprovider. Het CMS, de back-up van de code en de AI-tool kunnen gegevens buiten de EU verwerken. Sluiten uw regels dat uit, laat het ons dan vóór de offerte weten, zodat we andere mogelijkheden kunnen nagaan." },
          { type: "p", text: "Het hostingaccount en het domein staan op uw naam: wij richten ze in en u gaat akkoord met het contract. Daar draait de website. GitHub bewaart alleen een back-up van de code." },
        ],
      },
      {
        id: "subprocessors",
        question: "Wie verwerkt er nog meer gegevens?",
        short: "De hostingprovider en het CMS die we samen met u kiezen, GitHub als back-up van de code en Anthropic voor hulp van AI bij teksten. De offerte noemt ze allemaal.",
        answer: [
          { type: "p", text: "Dit is de gebruikelijke opzet voor een Projectwebsite of Instituutswebsite. De offerte vermeldt de aanbieders voor uw website." },
          {
            type: "table",
            caption: "Gebruikelijke aanbieders",
            head: ["Dienst", "Bedrijf", "Locatie van de gegevens"],
            rows: [
              ["Website en serverlogs", "Samen met u gekozen", "Vermeld in de offerte, in de EU als u dat eist"],
              ["Contentmanagementsysteem (CMS)", "Samen met u gekozen, bijvoorbeeld Sanity US Inc., VS", "Bij Sanity: België (primair) en VS, met tijdelijke kopieën (cache) in andere landen"],
              ["Back-up en versiegeschiedenis van de code", "GitHub, Inc., VS", "VS en andere landen"],
              ["Hulp van AI bij onderzoek en teksten (Claude)", "Anthropic, VS of Ierland, afhankelijk van het contract", "Vermeld in de offerte"],
              ["Maandelijkse export van de content, met een onderhoudscontract", "Vermeld in de offerte", "EU"],
            ],
          },
          { type: "p", text: "GitHub bewaart een back-up van de code met alle eerdere versies, en ons team werkt daar aan de code. Het ontvangt geen gegevens over uw bezoekers. Het bewaart de namen en e-mailadressen van de mensen die aan de code werken, en eventuele teksten die deel uitmaken van de code. De offerte vermeldt wiens GitHub-account wordt gebruikt en welk contract geldt." },
          { type: "p", text: "Sanity is één mogelijkheid voor het CMS. We kunnen ook een ander gebruiken, of er een voor uw project bouwen. De keuze kan de prijs beïnvloeden, en de offerte vermeldt welk CMS het wordt." },
          { type: "p", text: "Kiest u Sanity, dan is volgens de standaardvoorwaarden Sanity US Inc., San Francisco, de contractpartij. Sanity geeft aan dat zijn contentdatabase op dit moment in België draait, op Google Cloud. Het noemt ook de Verenigde Staten als verwerkingslocatie, en sommige aanbieders die het inschakelt, zitten in de VS. De verwerkersovereenkomst bevat de standaardcontractbepalingen van de EU." },
          { type: "p", text: "Sanity bewaart de content van de website, ook de namen en foto’s die u publiceert, en de accounts van uw redacteuren. Bij een standaardwebsite maken bezoekers geen verbinding met Sanity: content, beelden en bestanden worden naar uw hostingprovider gekopieerd als de website wordt opgebouwd. Heeft uw website wel een directe verbinding nodig, dan staat dat in de offerte." },
          { type: "p", text: ["Het Sanity-account is van u, en u gaat akkoord met het contract. ", { label: "Lijst van subverwerkers van Sanity (in het Engels)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "Bij een standaardwebsite gaat het om deze persoonsgegevens:" },
          {
            type: "table",
            caption: "Persoonsgegevens bij een Projectwebsite of Instituutswebsite in de standaarduitvoering",
            head: ["Gegevens", "Doel", "Ontvanger"],
            rows: [
              ["IP-adres en tijdstip van toegang", "Levering en beveiliging", "Hostingprovider"],
              ["Invoer in het contactformulier", "De aanvraag beantwoorden", "Hostingprovider, zo nodig een maildienst, daarna uw mailbox"],
              ["Namen, foto’s en contactgegevens die u publiceert", "De content van uw website", "CMS, hostingprovider, en Anthropic als AI wordt gebruikt voor teksten waar ze in staan"],
              ["Namen, e-mailadressen en IP-adressen van redacteuren", "Inloggen in het CMS", "CMS"],
            ],
          },
          { type: "p", text: "Een Platform kan meer gegevens verwerken. Die gegevensvelden leggen we samen met u vast voordat het ontwerp begint." },
        ],
      },
      {
        id: "ai",
        question: "Gebruikt u AI?",
        short: "Ja. We gebruiken Claude, van het Amerikaanse bedrijf Anthropic, voor sneller onderzoek en eerste versies. Ons team stuurt de AI aan en controleert elke tekst.",
        answer: [
          { type: "p", text: "Wij bepalen de richting, controleren de feiten aan de hand van de bronnen en redigeren de tekst. Er gaat niets online voordat u akkoord geeft." },
          { type: "p", text: "De offerte vermeldt welk contract geldt en waar de gegevens worden verwerkt. Wilt u niet dat AI voor uw teksten wordt gebruikt, laat het ons dan vóór de offerte weten. Dit kan de prijs beïnvloeden." },
        ],
      },
      {
        id: "processor-contract",
        question: "Is er een verwerkersovereenkomst?",
        short: "Ja. Interface Lab ondertekent er een voordat het voor u toegang krijgt tot persoonsgegevens. U kunt ons uw eigen model sturen.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Accounts bij externe aanbieders, zoals de hostingprovider, staan op uw naam. Met hun standaardverwerkersovereenkomsten gaat u zelf online akkoord." },
        ],
      },
      {
        id: "cookies",
        question: "Heeft de website een cookiebanner nodig?",
        short: "Niet zoals wij die standaard leveren: geen analysetools, geen ingesloten video’s of kaarten, geen lettertypen van andere adressen.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Vraagt u om een dienst waarvoor toestemming nodig is, dan zeggen we dat voordat we die inbouwen. Zo kan uw functionaris voor gegevensbescherming beslissen." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Toegankelijkheid",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "Het niveau is in elk pakket hetzelfde." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "Hoe test u, en wat ontvangen we?",
        short: "We testen handmatig en met een testprogramma, en u krijgt een schriftelijk rapport. Het is onze eigen audit, geen onafhankelijke.",
        answer: [
          { type: "p", text: "We testen elk paginatype met het toetsenbord, met een schermlezer, bij 400% zoom, op contrast en met een automatisch testprogramma." },
          { type: "p", text: "Het rapport vermeldt de datum, de pagina’s, de methode en de open punten. U kunt het gebruiken voor uw toegankelijkheidsverklaring." },
          { type: "p", text: "Onze audit is in elk pakket inbegrepen. Hebt u een audit door een onafhankelijke instantie nodig, dan is dat een aparte post." },
          { type: "p", text: ["Onze eigen website hebben we nog niet met een echte schermlezer getest. In de ", { label: "toegankelijkheidsverklaring", href: "/accessibility" }, " staan alle open punten."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "Waarvoor blijven wij verantwoordelijk?",
        short: "U publiceert de toegankelijkheidsverklaring en bent verantwoordelijk voor de content die u later toevoegt.",
        answer: [
          { type: "p", text: "Nieuwe beelden, tabellen en pdf-bestanden kunnen nieuwe drempels opwerpen. Onze training gaat daarop in." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Deze uitleg is niet in onze prijs inbegrepen. ", { label: "Welke toegankelijkheidsregels gelden", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Beveiliging en onderhoud",
    questions: [
      {
        id: "updates",
        question: "Wie installeert updates?",
        short: "Interface Lab, tot 30 dagen na de lancering. Daarna kiest u: een onderhoudscontract, uw IT-afdeling of losse opdrachten.",
        answer: [
          { type: "p", text: `Uw IT-afdeling werkt dan met onze schriftelijke instructies. Losse opdrachten kosten ${prices.hourly} per uur, en daartussen houdt niemand de website in de gaten.` },
          { type: "p", text: "Wijs vóór de lancering een verantwoordelijke aan. Een website zonder updates wordt een beveiligingsrisico." },
          {
            type: "table",
            caption: "Onderhoudscontracten, exclusief btw",
            head: ["Onderdeel", care.name, carePlus.name],
            rows: [
              ["Prijs", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Updates", "Vier rondes per jaar, plus kritieke beveiligingsupdates", "Elke maand, plus kritieke beveiligingsupdates"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Meerwerk", `${prices.hourly} per uur, vooraf schriftelijk afgesproken`, `${prices.hourly} per uur, vooraf schriftelijk afgesproken`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Wat elk contract omvat", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Wie bewaart back-ups?",
        short: "De hostingprovider maakt back-ups van de website, zoals vermeld in de offerte. GitHub bewaart de code. De content in het CMS heeft een eigen export nodig.",
        answer: [
          { type: "p", text: "De offerte vermeldt hoe vaak de hostingprovider back-ups maakt en hoelang hij ze bewaart. GitHub bewaart alle eerdere versies van de code, maar niet de content uit het CMS." },
          { type: "p", text: "Onze onderhoudscontracten omvatten een maandelijkse export van uw content, en de laatste twaalf exports worden in de EU bewaard. Zonder contract moet uw team de content zelf exporteren, tenzij de offerte een andere back-up vermeldt." },
        ],
      },
      {
        id: "incidents",
        question: "Wat gebeurt er bij een beveiligingsincident?",
        short: "We mailen u zonder onredelijke vertraging als we kennis krijgen van een incident dat gevolgen heeft voor uw website of de gegevens ervan.",
        answer: [
          { type: "p", text: "We vertellen u wat we weten, wat we doen en wat u moet beslissen. De details staan in de verwerkersovereenkomst." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Eigendom en overdracht",
    questions: [
      {
        id: "rights",
        question: "Van wie zijn de code en het ontwerp?",
        short: "Van u: met de laatste betaling dragen we de auteursrechten over op wat we voor u maken. Voor sommige delen, zoals opensourcesoftware, blijven eigen voorwaarden gelden.",
        answer: [
          { type: "p", text: `Tot de laatste betaling blijft het werk eigendom van ${company.legalName}. U mag de website vanaf de lancering gebruiken.` },
          { type: "p", text: "Ook voor gekochte lettertypen of beelden blijven eigen voorwaarden gelden, net als voor het CMS als dat een gehuurde dienst is. De offerte somt deze delen op." },
        ],
      },
      {
        id: "handover",
        question: "Wat ontvangen we?",
        short: "Code, ontwerpbestanden, accounts, instructies, het toegankelijkheidsrapport en een training. Een andere leverancier kan daarmee verder.",
        answer: [
          { type: "p", text: "De broncode krijgt u met de wijzigingsgeschiedenis. De accounts voor hosting, domein en een eventueel gehuurd CMS staan op uw naam. Bouwen wij het CMS, dan ontvangt u de code ervan. De instructies zijn schriftelijk en gaan over het bewerken en updaten van de website. De training is voor uw redacteuren." },
        ],
      },
      {
        id: "continuity",
        question: "Wat als Interface Lab ermee stopt?",
        short: "Uw website draait niet op onze servers. Hosting en domein staan op uw naam, en een andere ontwikkelaar kan verder.",
        answer: [
          { type: "p", text: "Bij de overdracht ontvangt u de code en de instructies, en de content kan uit het CMS worden geëxporteerd. We kiezen de techniek per project, bijvoorbeeld Next.js of Astro. De offerte noemt die techniek, zodat een andere ontwikkelaar weet wat er te verwachten valt." },
          { type: "p", text: "Hetzelfde geldt als u bij ons weg wilt. U trekt onze toegang in en hebt geen toestemming van ons nodig." },
          { type: "p", text: "Wij zijn een jong bedrijf, dus deze vraag is terecht. Rond de overdracht af bij de lancering, ook als u onderhoud bij ons afneemt." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documenten",
    questions: [
      {
        id: "available-documents",
        question: "Wat kunnen we opvragen?",
        short: "Een schriftelijke offerte, na het eerste gesprek. Onze bedrijfsgegevens zijn openbaar in het Estse handelsregister.",
        answer: [
          { type: "p", text: [`Zoek in het register op nummer ${company.registerNumber}. Ook openbaar: `, links.legalNotice, ", ", links.privacy, " en de ", { label: "toegankelijkheidsverklaring", href: "/accessibility" }, " van deze website."] },
        ],
      },
      {
        id: "missing-question",
        question: "Staat uw vraag er niet bij?",
        short: ["Schrijf naar ", links.email, " of stuur uw eigen checklist. We vullen die in, ook de punten waaraan we niet voldoen."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Voor inkoop en gegevensbescherming",
  lead: "Wil een collega bij ons een website bestellen? Hier staan antwoorden voor inkoop, gegevensbescherming, IT en toegankelijkheid.",
  companyLine: `${company.legalName}, registratienr. ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: informatie voor inkoop en gegevensbescherming",
      /** Add the canonical address after this sentence. */
      body: "Deze pagina beantwoordt vragen over prijs, hosting, persoonsgegevens, toegankelijkheid en overdracht bij een website van Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Vragen: ${company.email}`,
};
