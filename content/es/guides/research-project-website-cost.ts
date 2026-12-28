import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";
import { prices } from "../shared";

export const costGuide: Guide = {
  slug: "research-project-website-cost",
  meta: {
    title: "¿Cuánto cuesta la web de un proyecto de investigación?",
    description: "Presupuestos publicados de 700\u00a0€ a 54.621\u00a0€, qué determina el precio, un cálculo a tres años y los costes que suelen olvidarse.",
    path: "/guides/research-project-website-cost",
  },
  title: "¿Cuánto cuesta la web de un proyecto de investigación?",
  shortAnswer: `Las cifras publicadas van de 700\u00a0€ por una web ya hecha a más de 50.000\u00a0€ por una con base de datos. La Web de proyecto de Interface Lab cuesta desde ${prices.project} sin IVA. Prevea también los años posteriores al lanzamiento: el alojamiento y nuestro plan de mantenimiento más pequeño suman unos 1300\u00a0€ al año.`,
  published: "2026-12-25",
  updated: "2026-12-28",
  sections: [
    {
      id: "figures",
      title: "¿Cuánto pagan otros?",
      body: [
        { type: "p", text: "Pocas agencias publican precios. En diciembre de 2026 consultamos las webs de once proveedores que trabajan para la investigación y el sector público en Europa. Solo uno mostraba cifras en la página consultada. Las licitaciones son una fuente mejor, porque los compradores públicos suelen indicar un presupuesto." },
        {
          type: "table",
          caption: "Precios y presupuestos publicados, 2025 y 2026",
          head: ["Qué se ofreció o se compró", "Importe"],
          rows: [
            ["Web de proyecto ya hecha, de un proveedor especializado", "700\u00a0€ o 1500\u00a0€, más 15\u00a0€ al mes"],
            ["Nuestra Web de proyecto", `desde ${prices.project} sin IVA`],
            ["Rediseño y ampliación de tres plataformas Drupal, OPERAS, Bruselas, 2026", "unos 45.000\u00a0€ sin IVA"],
            ["Ampliación de una web de proyecto en WordPress con base de datos, ZOE Institute, Colonia, 2025", "54.621,85\u00a0€ sin IVA"],
          ],
        },
        { type: "p", text: "Con estos importes se compran cosas muy distintas, por lo que muestran una horquilla y no una media. Los encargos directos pequeños rara vez se publican. Apenas encontramos registros públicos de ellos." },
      ],
    },
    {
      id: "drivers",
      title: "¿Qué encarece una web?",
      body: [
        { type: "p", text: "El número de páginas importa menos de lo que se suele pensar. Veinte páginas de publicaciones con el mismo diseño se hacen rápido. Cuatro páginas con cuatro diseños, no." },
        {
          type: "list",
          items: [
            "Tipos de página: cada diseño nuevo se crea, se desarrolla y se prueba.",
            "Idiomas: cada uno añade trabajo en el gestor de contenidos, los menús y las pruebas. Pregunte si la traducción está incluida.",
            "Identidad: si el proyecto no tiene logotipo, alguien lo diseña y consigue que el consorcio lo apruebe.",
            "Funciones: los accesos de usuarios, las bases de datos y los envíos necesitan seguridad y soporte posterior.",
            "Contenido antiguo: trasladar a mano 300 noticias puede llevar más tiempo que desarrollar la web.",
            "Aprobaciones: tres rondas de comentarios de ocho socios suponen horas de trabajo.",
          ],
        },
        { type: "p", text: "El último punto depende de usted. Designe a una persona que reúna los comentarios y tenga la última palabra." },
      ],
    },
    {
      id: "three-years",
      title: "¿Cuánto cuesta en tres años?",
      body: [
        { type: "p", text: "El desarrollo se paga una vez. Las actualizaciones y los pequeños cambios llegan cada año. Esta es una misma web con tres formas de mantenerla, según nuestros precios." },
        {
          type: "table",
          caption: "Web de proyecto en tres años, sin IVA y sin los costes de alojamiento, dominio y gestor de contenidos",
          head: ["Concepto", "Care", "Encargos sueltos", "Care Plus"],
          /* Recalculate if a price in shared.ts changes: 12 x €99 = €1,188; 16 x €85 = €1,360; 12 x €500 = €6,000. */
          rows: [
            ["Web", "4500\u00a0€", "4500\u00a0€", "4500\u00a0€"],
            ["Primer año", "1188\u00a0€", "1360\u00a0€", "6000\u00a0€"],
            ["Segundo año", "1188\u00a0€", "1360\u00a0€", "6000\u00a0€"],
            ["Tercer año", "1188\u00a0€", "1360\u00a0€", "6000\u00a0€"],
            ["Total", "8064\u00a0€", "8580\u00a0€", "22.500\u00a0€"],
          ],
        },
        { type: "p", text: "Care cubre las actualizaciones, las comprobaciones y tres horas de pequeños cambios al año. Care Plus cuesta desde 500\u00a0€ al mes e incluye cuatro horas de trabajo mensuales, por lo que conviene a una web que cambia continuamente. Las cifras de los encargos sueltos suponen 16 horas al año a 85\u00a0€. Ese número es un ejemplo. Con encargos sueltos nadie vigila la web entretanto, así que es su equipo quien debe detectar los problemas." },
        { type: "p", text: "Un alojamiento estándar en Alemania y un dominio cuestan unos 105\u00a0€ al año. El gestor de contenidos tiene su propio precio. Sanity, por ejemplo, es gratuito o, con cuatro personas en el plan de pago, cuesta 720\u00a0$ al año." },
        { type: "p", text: "Pregunte a todos los proveedores por el coste anual. Una oferta que solo contiene el desarrollo está incompleta." },
      ],
    },
    {
      id: "after-the-grant",
      title: "¿Qué costes continúan tras la subvención?",
      body: [
        { type: "p", text: "El alojamiento, el dominio, las licencias y las actualizaciones continúan mientras la web esté en línea. Pregunte pronto a su entidad financiadora si cubre costes posteriores al final de la subvención. Si no lo hace, decida qué socio se hace cargo." },
        { type: "p", text: ["Algunas instituciones lo ponen como condición. La ", { label: "Universidad de Kassel (en alemán)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" }, " solo permite webs de agencias externas en excepciones justificadas. En ese caso, el alojamiento, el mantenimiento y la seguridad deben estar financiados durante toda la vida de la web."] },
        { type: "h3", text: "Costes que suelen faltar en el presupuesto" },
        {
          type: "list",
          items: [
            "Fotos, vídeo y tipografías de pago",
            "Licencias del gestor de contenidos",
            "Una auditoría de accesibilidad independiente, si su institución la pide",
            "Vídeos en lengua de signos y textos en lectura fácil, si se trata de un organismo federal alemán",
            "Su propio tiempo, sobre todo para reunir los textos de los socios",
          ],
        },
      ],
    },
    {
      id: "need",
      title: "¿Necesita web propia un proyecto de Horizonte Europa?",
      body: [
        { type: "p", text: legal.horizonWebsite.text },
        { type: "p", text: "Hágase otras dos preguntas. ¿Ofrece su universidad o instituto páginas de proyecto? ¿Necesitan los socios una dirección neutral que no pertenezca a ninguno de ellos? Si basta una página en una web existente, se ahorra dinero cada año." },
        { type: "p", text: ["Qué debe mostrar una web así: ", { label: "normas de Horizonte Europa y lista de comprobación", href: "/guides/horizon-europe-project-website" }, "."] },
      ],
    },
    {
      id: "direct-award",
      title: "¿Podemos encargarla sin licitación?",
      body: [
        { type: "p", text: "Depende del tipo de entidad y de la ley que se aplique. Pregunte a su servicio de contratación antes de pedir ofertas. En Alemania, los límites varían:" },
        { type: "list", items: [legal.federalDirectAward.text, legal.stateBodies.text, legal.grantRecipients.text] },
        { type: "p", text: legal.startingPricesAndLimits.text },
      ],
    },
    {
      id: "justify",
      title: "¿Cómo justificamos el precio?",
      body: [
        { type: "p", text: legal.bestValue.text },
        { type: "p", text: ["Envíe un ", { label: "pliego", href: "/guides/website-specification" }, " breve a varios proveedores y pida a todos las mismas partidas: diseño, desarrollo, pruebas de accesibilidad, formación y entrega, costes anuales y un precio por hora para los cambios."] },
        { type: "p", text: "Guarde las ofertas, con un párrafo sobre por qué eligió al proveedor. Si una oferta es mucho más barata, mire qué falta antes de comparar los totales." },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: anuncio de licitación, 2025 (PDF, en inglés)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: solicitud de propuestas, junio de 2026 (PDF, en inglés)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    { label: "Universidad de Kassel: normas para webs externas (en alemán)", href: "https://www.uni-kassel.de/hochschulverwaltung/themen/toolbox-fuer-oeffentlichkeitsarbeit/richtlinien-und-vorgaben/webpolicy-leitfaden-fuer-externe-webauftritte.html" },
    ...legal.horizonWebsite.sources,
    ...legal.federalDirectAward.sources,
    ...legal.stateBodies.sources,
    ...legal.grantRecipients.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nuestros precios",
    text: "Tres precios de partida, y lo que no está incluido.",
    link: { label: "Opciones y precios", href: "/pricing" },
  },
};
