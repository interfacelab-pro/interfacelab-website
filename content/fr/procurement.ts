import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Prestataire de sites web de recherche : achats et RGPD",
  description: "Prestataire, prix, hébergement, données personnelles, contrat RGPD, accessibilité, mises à jour et propriété : une page à transmettre ou à imprimer.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "Avec qui signerions-nous le contrat ?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. N° d’immatriculation ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "Combien cela coûte-t-il ?",
    answer: `Un Site de projet coûte à partir de ${prices.project}, un Site d’institut à partir de ${prices.institute}, une Plateforme à partir de ${prices.platform}. Prix HT.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Quelle norme d’accessibilité suivez-vous ?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Prestataire",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `${company.legalName} (osaühing), société à responsabilité limitée de droit estonien. Interface Lab est sa marque.`,
        facts: [
          { label: "Registre", value: `${company.registerName}, n° ${company.registerNumber}` },
          { label: "Immatriculation", value: company.registeredOn },
          { label: "Adresse", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Représentée par", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Qui fait le travail ?",
        short: "Notre propre équipe conçoit, développe et teste. S’il faut une compétence de plus, nous faisons appel à un spécialiste. L’offre indique votre contact, les responsabilités de chacun et tout sous-traitant éventuel.",
        answer: [
          { type: "p", text: `Votre seul cocontractant est ${company.legalName}. Nous vérifions le travail du spécialiste et en répondons comme du nôtre.` },
          { type: "p", text: "Les responsabilités indiquées dans l’offre couvrent la conception, le développement et les tests d’accessibilité." },
        ],
      },
      {
        id: "references",
        question: "Quelles sont vos références ?",
        short:
          project?.texts.referencesShort ??
          "Nous ne pouvons pas divulguer le nom de nos clients. Nos travaux passés relèvent de la recherche financée sur fonds publics : conception et développement de sites web, CMS et supports de présentation.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "Ces travaux comprenaient :" },
          {
            type: "list",
            items: [
              "La conception et le développement de sites web",
              "Le code sur GitHub avec l’historique des versions, et le déploiement par Vercel",
              "Sanity comme CMS, configuré pour les personnes qui publient",
              "Une brochure de présentation, avec un modèle",
            ],
          },
          { type: "p", text: `La société a été immatriculée le ${company.registeredOn}. Nous ne pouvons pas justifier d’un chiffre d’affaires pour les années antérieures et ne faisons état d’aucune certification. Si votre procédure exige l’un ou l’autre, nous ne remplissons pas les conditions.` },
        ],
      },
      {
        id: "insurance",
        question: "Êtes-vous assurés ?",
        short: `Non. ${company.legalName} n’a actuellement pas d’assurance de responsabilité civile professionnelle. Si vous l’exigez, dites-le-nous avant l’offre.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Prix et paiement",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Autres prix, HT",
            head: ["Prestation", "Prix"],
            rows: [
              ["Analyse technique d’un site existant", prices.review],
              ["Travaux hors du périmètre convenu", `${prices.hourly} par heure`],
              ["Maintenance, Care", `${prices.careMonth} par mois (${prices.careYear} par an)`],
              ["Maintenance, Care Plus", `à partir de ${prices.carePlusMonth} par mois (à partir de ${prices.carePlusYear} par an)`],
            ],
          },
          { type: "p", text: ["L’offre indique un prix ferme, avec une ligne pour la conception et une autre pour le développement. Compris, dans les quantités indiquées dans l’offre : la rédaction et la traduction, le transfert de l’ancien contenu, l’accessibilité des PDF et notre audit d’accessibilité. Non compris : les photos, les vidéos, les images et polices payantes, la langue des signes allemande et le langage facile à lire et à comprendre, les textes juridiques, ainsi que l’hébergement, le nom de domaine et les licences. ", { label: "Comparer les trois offres", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Pouvez-vous aussi développer une application ?",
        short: "Oui, pour Android et iOS, si votre projet de site en a besoin. Nous la chiffrons à part.",
        answer: [
          { type: "p", text: "Beaucoup de projets n’ont besoin que d’un bon site. Une application peut se justifier pour travailler hors connexion, utiliser des capteurs ou confier des tâches régulières aux participants." },
          { type: "p", text: "Les comptes Apple et Google devraient appartenir à votre organisation, pas à nous. Apple facture 99 dollars par an et Google 25 dollars une seule fois. Apple peut accorder la gratuité à certains organismes publics, éducatifs ou à but non lucratif. Chaque boutique d’applications décide elle-même si elle accepte une application." },
          { type: "p", text: "En règle générale, les organismes publics doivent aussi rendre leurs applications accessibles et publier une déclaration d’accessibilité distincte. Notre offre pour l’application précise comment nous la testons." },
          { type: "p", text: "Une application peut collecter des données personnelles, et les notifications push passent en général par Apple ou Google. Associez tôt votre délégué à la protection des données." },
          { type: "p", text: "Les deux boutiques relèvent régulièrement leurs exigences techniques. Prévoyez des mises à jour après le lancement et décidez de ce que deviendra l’application à la fin du projet. Nos formules de maintenance concernent les sites web. Le suivi d’une application fait l’objet d’un accord séparé." },
        ],
      },
      {
        id: "vat",
        question: "La TVA est-elle comprise ?",
        short: `Non. Tous les prix sont hors taxes. ${company.legalName} n’a actuellement pas de numéro de TVA.`,
        answer: [
          { type: "p", text: "L’offre indique le traitement de la TVA pour votre organisation et votre pays." },
        ],
      },
      {
        id: "payment",
        question: "Quand payons-nous ?",
        short: "Les organismes publics et les projets subventionnés paient après l’acceptation de chaque livrable. Les organisations privées paient 70 % avant la mise en ligne, acompte compris.",
        answer: [
          { type: "p", text: "Pour les organismes publics et les projets subventionnés : 40 % pour la conception, 40 % pour le développement et 20 % après la mise en ligne." },
          { type: "p", text: "Pour les organisations privées : 30 % à la commande, 40 % à la validation de la conception et 30 % à la mise en ligne." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "Combien de temps faut-il ?",
        short: "L’offre écrite contient un calendrier établi à partir de votre date de mise en ligne.",
        answer: [
          { type: "p", text: "Deux facteurs pèsent le plus : la date à laquelle vos textes et vos images arrivent, et la rapidité avec laquelle vos partenaires valident." },
        ],
      },
      {
        id: "scope-changes",
        question: "Et si le périmètre change ?",
        short: `Nous chiffrons d’abord les modifications par écrit, à ${prices.hourly} HT par heure. Sans votre accord écrit, le périmètre et le prix restent inchangés.`,
      },
      {
        id: "defects",
        question: "Et si le résultat ne correspond pas à l’offre ?",
        short: "Interface Lab corrige ses propres défauts sans frais, pendant au moins 30 jours après la mise en ligne.",
        answer: [
          { type: "p", text: "L’offre indique la durée exacte. Elle contient aussi les critères d’acceptation selon lesquels les deux parties vérifient le résultat. Vos droits légaux ne sont pas affectés." },
        ],
      },
      {
        id: "cancellation",
        question: "Pouvons-nous résilier en cours de projet ?",
        short: "Oui. Le coût dépend de l’étape atteinte et de votre échéancier de paiement.",
        answer: [
          { type: "p", text: `Les organismes publics et les projets subventionnés paient les livrables acceptés, ainsi que les heures déjà consacrées au suivant, à ${prices.hourly} par heure.` },
          { type: "p", text: `Si une autre organisation privée résilie avant d’avoir validé la conception, nous conservons les 30 % versés à la commande. Nous ne facturons rien de plus. Après la validation, nous facturons toutes les heures effectuées depuis la commande, à ${prices.hourly} par heure, et déduisons tout ce que vous avez payé, acompte compris. Au total, vous ne payez jamais plus que le prix convenu.` },
          { type: "p", text: `Exemple : un Site de projet coûte ${prices.project} HT et vous avez versé un acompte de 1 350 €. Vous résiliez après avoir validé la conception, avant le deuxième paiement. Nous avons travaillé 40 heures, soit 3 400 €. Nous déduisons les 1 350 €, et vous payez 2 050 €.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hébergement et données personnelles",
    questions: [
      {
        id: "hosting",
        question: "Où le site est-il hébergé ?",
        short: "Sur les serveurs d’un hébergeur choisi avec vous. Si le site doit rester dans l’UE, nous faisons appel à un hébergeur européen.",
        answer: [
          { type: "p", text: "Si l’hébergement dans l’UE n’est pas exigé, Cloudflare est une option solide. Ce service protège contre les attaques par saturation et chiffre chaque connexion. Il fournit les pages depuis des centres de données situés dans plus de 300 villes : elles se chargent donc vite pour les partenaires d’autres pays. Il est certifié ISO 27001. Cloudflare est une société américaine, et des données peuvent être traitées hors de l’UE." },
          { type: "p", text: "Si vos règles exigent un hébergement dans l’UE, nous faisons appel à un fournisseur européen dont le centre de données se trouve dans l’UE, ou nous utilisons vos propres serveurs. L’offre indique le fournisseur et le lieu : vous connaissez donc les deux avant de signer." },
          { type: "p", text: "Cela vaut pour l’hébergeur. Le CMS, la sauvegarde du code et l’outil d’IA peuvent traiter des données hors de l’UE. Si vos règles l’excluent, dites-le-nous avant l’offre, afin que nous puissions étudier d’autres options." },
          { type: "p", text: "Le compte d’hébergement et le nom de domaine sont à votre nom : nous les configurons et vous acceptez le contrat. C’est là que le site fonctionne. GitHub ne conserve qu’une sauvegarde du code." },
        ],
      },
      {
        id: "subprocessors",
        question: "Qui d’autre traite des données ?",
        short: "L’hébergeur et le CMS choisis avec vous, GitHub pour la sauvegarde du code, et Anthropic pour l’assistance par IA sur les textes. L’offre les indique tous.",
        answer: [
          { type: "p", text: "C’est la configuration habituelle d’un Site de projet ou d’un Site d’institut. L’offre dresse la liste des fournisseurs pour votre site." },
          {
            type: "table",
            caption: "Fournisseurs habituels",
            head: ["Service", "Société", "Lieu des données"],
            rows: [
              ["Site web et journaux du serveur", "Choisie avec vous", "Indiqué dans l’offre, dans l’UE si vous l’exigez"],
              ["Outil de gestion de contenu (CMS)", "Choisie avec vous, par exemple Sanity US Inc., États-Unis", "Avec Sanity : Belgique (lieu principal) et États-Unis, avec des copies en cache dans d’autres pays"],
              ["Sauvegarde et historique des versions du code", "GitHub, Inc., États-Unis", "États-Unis et autres pays"],
              ["Assistance par IA pour les recherches et les textes (Claude)", "Anthropic, États-Unis ou Irlande, selon le contrat", "Indiqué dans l’offre"],
              ["Export mensuel du contenu, avec une formule de maintenance", "Indiquée dans l’offre", "UE"],
            ],
          },
          { type: "p", text: "GitHub conserve une sauvegarde du code avec toutes les versions antérieures, et notre équipe y travaille. GitHub ne reçoit aucune donnée sur les personnes qui consultent votre site. Il enregistre le nom et l’adresse e-mail des personnes qui travaillent sur le code, ainsi que les textes qui en font partie. L’offre précise quel compte GitHub est utilisé et quel contrat s’applique." },
          { type: "p", text: "Sanity est une option parmi d’autres pour le CMS. Nous pouvons aussi en utiliser un autre ou en créer un pour votre projet. Ce choix peut modifier le prix, et l’offre l’indique." },
          { type: "p", text: "Si vous choisissez Sanity, ses conditions standard désignent Sanity US Inc., San Francisco, comme cocontractant. Sanity déclare que sa base de contenu fonctionne actuellement en Belgique, sur Google Cloud. L’entreprise cite aussi les États-Unis comme lieu de traitement, et certains de ses fournisseurs s’y trouvent. Son contrat de sous-traitance RGPD comprend les clauses contractuelles types de l’UE." },
          { type: "p", text: "Sanity stocke le contenu du site, y compris les noms ou les photos que vous publiez, et les comptes des personnes qui publient. Sur un site standard, le navigateur des internautes ne se connecte pas à Sanity : le contenu, les images et les fichiers sont copiés chez votre hébergeur lors de la génération du site. Si votre site nécessite une connexion directe, l’offre le précise." },
          { type: "p", text: ["Le compte Sanity vous appartient et vous acceptez le contrat correspondant. ", { label: "Liste des sous-traitants ultérieurs de Sanity (en anglais)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "Un site standard implique les données personnelles suivantes :" },
          {
            type: "table",
            caption: "Données personnelles dans un Site de projet ou un Site d’institut standard",
            head: ["Données", "Finalité", "Destinataire"],
            rows: [
              ["Adresse IP et heure d’accès", "Transmission des pages et sécurité", "Hébergeur"],
              ["Données saisies dans le formulaire de contact", "Réponse à la demande", "Hébergeur, un service d’e-mail si nécessaire, puis votre messagerie"],
              ["Noms, photos et coordonnées que vous publiez", "Contenu de votre site", "CMS, hébergeur, et Anthropic si l’IA est utilisée pour des textes qui les contiennent"],
              ["Noms, e-mails et adresses IP des personnes qui publient", "Connexion au CMS", "CMS"],
            ],
          },
          { type: "p", text: "Une Plateforme peut en traiter davantage. Nous dressons la liste de ces champs de données avec vous avant le début de la conception." },
        ],
      },
      {
        id: "ai",
        question: "Utilisez-vous l’IA ?",
        short: "Oui. Nous utilisons Claude, de la société américaine Anthropic, pour accélérer les recherches et la rédaction des premières versions. Notre équipe pilote l’outil et relit chaque texte.",
        answer: [
          { type: "p", text: "Nous fixons l’orientation, vérifions les faits à la source et retravaillons la formulation. Rien n’est mis en ligne sans votre validation." },
          { type: "p", text: "L’offre précise quel contrat s’applique et où les données sont traitées. Si vous ne voulez pas que l’IA soit utilisée pour vos textes, dites-le-nous avant l’offre. Cela peut modifier le prix." },
        ],
      },
      {
        id: "processor-contract",
        question: "Y a-t-il un contrat de sous-traitance RGPD (AV-Vertrag) ?",
        short: "Oui. Interface Lab en signe un avant d’accéder à des données personnelles pour votre compte. Vous pouvez nous envoyer votre propre modèle.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Les comptes auprès de fournisseurs externes, comme l’hébergeur, sont à votre nom. Vous acceptez vous-même, en ligne, leurs contrats de sous-traitance RGPD standard." },
        ],
      },
      {
        id: "cookies",
        question: "Le site a-t-il besoin d’un bandeau cookies ?",
        short: "Pas dans la version que nous livrons par défaut : ni mesure d’audience, ni vidéos ou cartes intégrées, ni polices provenant d’autres adresses.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Si vous demandez un service soumis au consentement, nous vous en informons avant de l’intégrer, afin que votre délégué à la protection des données puisse décider." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibilité",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "Le niveau est le même dans chaque offre." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "Comment testez-vous, et que recevons-nous ?",
        short: "Nous testons à la main et avec un outil, et vous remettons un rapport écrit. C’est notre propre audit, pas un audit indépendant.",
        answer: [
          { type: "p", text: "Nous testons chaque type de page au clavier, avec un lecteur d’écran et avec un zoom à 400 %. Nous vérifions aussi les contrastes et utilisons un outil de contrôle automatique." },
          { type: "p", text: "Le rapport indique la date, les pages, la méthode et les points ouverts. Vous pouvez l’utiliser pour votre déclaration d’accessibilité." },
          { type: "p", text: "Notre audit est compris dans chaque offre. S’il vous faut celui d’un organisme indépendant, il constitue un poste à part." },
          { type: "p", text: ["Nous n’avons pas encore testé notre propre site avec un véritable lecteur d’écran. Sa ", { label: "déclaration d’accessibilité", href: "/accessibility" }, " énumère tous les points ouverts."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "Que reste-t-il à notre charge ?",
        short: "Vous publiez la déclaration d’accessibilité et répondez du contenu que vous ajoutez par la suite.",
        answer: [
          { type: "p", text: "De nouvelles images, de nouveaux tableaux et de nouveaux fichiers PDF peuvent créer de nouveaux obstacles. Notre formation aborde ce point." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Notre prix ne comprend pas ces explications. ", { label: "Quelles règles d’accessibilité s’appliquent", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Sécurité et maintenance",
    questions: [
      {
        id: "updates",
        question: "Qui installe les mises à jour ?",
        short: "Interface Lab, jusqu’à 30 jours après la mise en ligne. Ensuite, vous choisissez : une formule de maintenance, votre service informatique ou des interventions ponctuelles.",
        answer: [
          { type: "p", text: `Votre service informatique travaillerait à l’aide de notre mode d’emploi écrit. Les interventions ponctuelles coûtent ${prices.hourly} par heure, et personne ne surveille le site entre-temps.` },
          { type: "p", text: "Merci de désigner une personne responsable avant la mise en ligne. Un site sans mises à jour devient un risque pour la sécurité." },
          {
            type: "table",
            caption: "Formules de maintenance, HT",
            head: ["Élément", care.name, carePlus.name],
            rows: [
              ["Prix", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Mises à jour", "Quatre séries par an, plus les correctifs de sécurité critiques", "Chaque mois, plus les correctifs de sécurité critiques"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Travaux supplémentaires", `${prices.hourly} par heure, après accord écrit`, `${prices.hourly} par heure, après accord écrit`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Ce que comprend chaque formule", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Qui conserve les sauvegardes ?",
        short: "L’hébergeur sauvegarde le site, comme indiqué dans l’offre. GitHub conserve le code. Le contenu du CMS nécessite son propre export.",
        answer: [
          { type: "p", text: "L’offre indique la fréquence des sauvegardes de l’hébergeur et leur durée de conservation. GitHub conserve toutes les versions antérieures du code, mais pas le contenu du CMS." },
          { type: "p", text: "Nos formules de maintenance comprennent un export mensuel de votre contenu, et les douze derniers exports sont conservés dans l’UE. Sans formule, votre équipe doit exporter elle-même le contenu, sauf si l’offre prévoit une autre sauvegarde." },
        ],
      },
      {
        id: "incidents",
        question: "Que se passe-t-il en cas d’incident de sécurité ?",
        short: "Nous vous écrivons par e-mail dans les meilleurs délais après avoir eu connaissance d’un incident qui touche votre site ou ses données.",
        answer: [
          { type: "p", text: "Nous vous disons ce que nous savons, ce que nous faisons et ce que vous devez décider. Le contrat de sous-traitance RGPD contient les détails." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Propriété et remise du site",
    questions: [
      {
        id: "rights",
        question: "À qui appartiennent le code et le graphisme ?",
        short: "À vous : au dernier paiement, nous vous cédons les droits patrimoniaux sur ce que nous créons pour vous. Certains éléments, comme les logiciels open source, restent soumis à leurs propres conditions.",
        answer: [
          { type: "p", text: `Jusqu’au dernier paiement, le travail appartient à ${company.legalName}. Vous pouvez utiliser le site dès sa mise en ligne.` },
          { type: "p", text: "Les polices ou les images achetées restent aussi soumises à leurs propres conditions, de même que le CMS s’il s’agit d’un service en location. L’offre énumère ces éléments." },
        ],
      },
      {
        id: "handover",
        question: "Que recevons-nous ?",
        short: "Le code, les fichiers de conception, les comptes, le mode d’emploi, le rapport d’accessibilité et une formation. Un autre prestataire peut prendre la suite sur cette base.",
        answer: [
          { type: "p", text: "Le code source est remis avec l’historique de ses modifications. Les comptes pour l’hébergement, le nom de domaine et tout CMS en location sont à votre nom. Si nous créons le CMS, vous en recevez le code. Le mode d’emploi est écrit et explique comment modifier et mettre à jour le site. La formation s’adresse aux personnes qui publient." },
        ],
      },
      {
        id: "continuity",
        question: "Et si Interface Lab cesse son activité ?",
        short: "Votre site ne fonctionne pas sur nos serveurs. L’hébergement et le nom de domaine sont à votre nom, et un autre développeur peut prendre la suite.",
        answer: [
          { type: "p", text: "Vous recevez le code et le mode d’emploi à la remise du site, et le contenu peut être exporté du CMS. Nous choisissons la technologie pour chaque projet, par exemple Next.js ou Astro. L’offre la précise, pour qu’un autre développeur sache à quoi s’attendre." },
          { type: "p", text: "Il en va de même si vous souhaitez nous quitter. Vous supprimez nos accès et n’avez besoin d’aucune autorisation de notre part." },
          { type: "p", text: "Nous sommes une jeune société : la question est donc légitime. Faites procéder à la remise complète dès la mise en ligne, même si vous nous confiez la maintenance." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documents",
    questions: [
      {
        id: "available-documents",
        question: "Que pouvons-nous demander ?",
        short: "Une offre écrite, après le premier appel. Les informations sur notre société sont publiques, au registre du commerce estonien.",
        answer: [
          { type: "p", text: [`Cherchez le numéro ${company.registerNumber} dans le registre. Sont également publiques : les `, { label: "mentions légales", href: "/legal-notice" }, ", la page ", { label: "Confidentialité", href: "/privacy" }, " et la ", { label: "déclaration d’accessibilité", href: "/accessibility" }, " de ce site."] },
        ],
      },
      {
        id: "missing-question",
        question: "Votre question n’y figure pas ?",
        short: ["Écrivez à ", links.email, " ou envoyez votre propre liste de contrôle. Nous la remplissons, y compris pour les exigences auxquelles nous ne répondons pas."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Achats et protection des données",
  lead: "Si une personne de votre organisation veut nous commander un site web, voici des réponses pour les achats, la protection des données, l’informatique et l’accessibilité.",
  companyLine: `${company.legalName}, n° d’immatriculation ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab : informations pour les achats et la protection des données",
      /** Add the canonical address after this sentence. */
      body: "Cette page répond aux questions sur le prix, l’hébergement, les données personnelles, l’accessibilité et la remise d’un site web réalisé par Interface Lab :",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Questions : ${company.email}`,
};
