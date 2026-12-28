import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Web de investigación: contratación y protección de datos",
  description: "Proveedor, precios, alojamiento, datos personales, encargo del tratamiento, accesibilidad, actualizaciones, derechos y entrega, en una página imprimible.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "¿Con quién firmaríamos el contrato?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. N.º de registro ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "¿Cuánto cuesta?",
    answer: `Una Web de proyecto cuesta desde ${prices.project}; una Web de instituto, desde ${prices.institute}; una Plataforma, desde ${prices.platform}. Todo sin IVA.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "¿Qué norma de accesibilidad siguen?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Proveedor",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `Con ${company.legalName} (osaühing), una sociedad de responsabilidad limitada estonia. Interface Lab es su marca.`,
        facts: [
          { label: "Registro", value: `${company.registerName}, n.º ${company.registerNumber}` },
          { label: "Fecha de inscripción", value: company.registeredOn },
          { label: "Dirección", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Representante", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "Correo electrónico", value: company.email },
        ],
      },
      {
        id: "team",
        question: "¿Quién hace el trabajo?",
        short: "Nuestro propio equipo diseña, desarrolla y prueba. Cuando un trabajo requiere otro especialista, lo incorporamos. La oferta indica su persona de contacto, quién responde de qué y cualquier subcontratista.",
        answer: [
          { type: "p", text: `Ustedes contratan solo con ${company.legalName}. Revisamos el trabajo del especialista y respondemos de él como del nuestro.` },
          { type: "p", text: "Las responsabilidades que figuran en la oferta abarcan el diseño, el desarrollo y las pruebas de accesibilidad." },
        ],
      },
      {
        id: "references",
        question: "¿Qué referencias tienen?",
        short:
          project?.texts.referencesShort ??
          "No podemos revelar los nombres de clientes. Nuestro trabajo anterior pertenece a la investigación con fondos públicos: diseño y desarrollo web, un gestor de contenidos y material de presentación.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "El trabajo incluyó:" },
          {
            type: "list",
            items: [
              "Diseño y desarrollo web",
              "Código en GitHub con su historial de versiones, despliegue con Vercel",
              "Sanity como gestor de contenidos, configurado para las personas que editan",
              "Folleto de presentación, con una plantilla",
            ],
          },
          { type: "p", text: `La empresa se inscribió el ${company.registeredOn}. No podemos acreditar el volumen de negocios de años anteriores ni afirmamos tener certificados. Si su procedimiento exige alguna de las dos cosas, no cumplimos los requisitos.` },
        ],
      },
      {
        id: "insurance",
        question: "¿Tienen seguro?",
        short: `No. ${company.legalName} no tiene actualmente un seguro de responsabilidad civil de empresa. Si lo exigen, indíquenlo antes de la oferta.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Precios y pago",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Otros precios, sin IVA",
            head: ["Concepto", "Precio"],
            rows: [
              ["Revisión técnica de una web existente", prices.review],
              ["Trabajo fuera del alcance acordado", `${prices.hourly} por hora`],
              ["Mantenimiento, Care", `${prices.careMonth} al mes (${prices.careYear} al año)`],
              ["Mantenimiento, Care Plus", `desde ${prices.carePlusMonth} al mes (desde ${prices.carePlusYear} al año)`],
            ],
          },
          { type: "p", text: ["La oferta indica un precio fijo, con el diseño y el desarrollo en partidas separadas. Incluido, en las cantidades que indica la oferta: redacción y traducción, traslado del contenido antiguo, PDF accesibles y nuestra auditoría de accesibilidad. No incluido: fotos, vídeo, imágenes y tipografías de pago, lengua de signos alemana y lectura fácil, textos jurídicos, y costes de alojamiento, dominio y licencias. ", { label: "Comparar las tres opciones", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "¿También desarrollan aplicaciones móviles?",
        short: "Sí, para Android e iOS, si su proyecto web lo necesita. Damos un precio aparte.",
        answer: [
          { type: "p", text: "Muchos proyectos solo necesitan una buena web. Una aplicación puede tener sentido para trabajar sin conexión, usar sensores o pedir tareas periódicas a los participantes." },
          { type: "p", text: "Las cuentas en Apple y Google deberían pertenecer a su organización, no a nosotros. Apple cobra 99 dólares al año y Google 25 dólares una sola vez. Apple puede eximir del pago a algunas entidades públicas, educativas y sin ánimo de lucro. Cada tienda decide por sí misma si acepta una aplicación." },
          { type: "p", text: "Por regla general, los organismos públicos también deben hacer accesibles sus aplicaciones y publicar una declaración de accesibilidad propia para ellas. Nuestra oferta para la aplicación indica cómo la probamos." },
          { type: "p", text: "Una aplicación puede recoger datos personales, y las notificaciones push suelen pasar por Apple o Google. Conviene consultar pronto a su delegado de protección de datos." },
          { type: "p", text: "Ambas tiendas elevan con regularidad sus requisitos técnicos. Prevean actualizaciones después del lanzamiento y decidan qué pasará con la aplicación cuando termine el proyecto. Nuestros planes de mantenimiento son para webs. El mantenimiento de una aplicación se acuerda aparte." },
        ],
      },
      {
        id: "vat",
        question: "¿El IVA está incluido?",
        short: `No. Todos los precios son sin IVA. ${company.legalName} no tiene actualmente NIF-IVA.`,
        answer: [
          { type: "p", text: "La oferta indica cómo se aplica el IVA en el caso de su entidad y su país." },
        ],
      },
      {
        id: "payment",
        question: "¿Cuándo pagamos?",
        short: "Las entidades públicas y los proyectos subvencionados pagan tras aceptar cada entregable. Las entidades privadas pagan el 70\u00a0% antes del lanzamiento, incluido un anticipo.",
        answer: [
          { type: "p", text: "Entidades públicas y proyectos subvencionados: 40\u00a0% por el diseño, 40\u00a0% por el desarrollo y 20\u00a0% tras el lanzamiento." },
          { type: "p", text: "Entidades privadas: 30\u00a0% con el encargo, 40\u00a0% al aprobar el diseño y 30\u00a0% en el lanzamiento." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "¿Cuánto tiempo se tarda?",
        short: "La oferta por escrito contiene un calendario pensado a partir de su fecha de lanzamiento.",
        answer: [
          { type: "p", text: "Dos cosas influyen más que el resto: cuándo llegan sus textos e imágenes, y con qué rapidez dan el visto bueno sus socios." },
        ],
      },
      {
        id: "scope-changes",
        question: "¿Y si cambia el alcance?",
        short: `Primero presupuestamos los cambios por escrito, a ${prices.hourly} por hora sin IVA. Sin su aprobación por escrito, el alcance y el precio no varían.`,
      },
      {
        id: "defects",
        question: "¿Y si el resultado no se ajusta a la oferta?",
        short: "Interface Lab corrige sus propios defectos sin coste, durante al menos 30 días tras el lanzamiento.",
        answer: [
          { type: "p", text: "La oferta indica el plazo exacto. También contiene los criterios de aceptación con los que ambas partes comprueban el resultado. Sus derechos legales no se ven afectados." },
        ],
      },
      {
        id: "cancellation",
        question: "¿Podemos cancelar durante el proyecto?",
        short: "Sí. El coste depende de la fase y de su plan de pago.",
        answer: [
          { type: "p", text: `Las entidades públicas y los proyectos subvencionados pagan los entregables aceptados y las horas ya trabajadas en el siguiente, a ${prices.hourly} por hora.` },
          { type: "p", text: `Las demás entidades privadas que cancelan antes de aprobar el diseño pierden el anticipo del 30\u00a0%. No facturamos nada más. Después de la aprobación, facturamos todas las horas trabajadas desde el encargo a ${prices.hourly} por hora y descontamos todo lo pagado, incluido el anticipo. En total, nunca pagan más que el precio acordado.` },
          { type: "p", text: `Ejemplo: una Web de proyecto cuesta ${prices.project} sin IVA, y ustedes han pagado un anticipo de 1350\u00a0€. Cancelan después de aprobar el diseño y antes del segundo pago. Hemos trabajado 40 horas, es decir, 3400\u00a0€. Descontamos los 1350\u00a0€ y ustedes pagan 2050\u00a0€.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Alojamiento y datos personales",
    questions: [
      {
        id: "hosting",
        question: "¿Dónde se aloja la web?",
        short: "En los servidores de un proveedor que elegimos con ustedes. Si la web debe permanecer en la UE, usamos un proveedor europeo.",
        answer: [
          { type: "p", text: "Si no se exige el alojamiento en la UE, Cloudflare es una buena opción. Protege contra ataques de denegación de servicio y cifra todas las conexiones. Entrega las páginas desde centros de datos en más de 300 ciudades, por lo que se cargan rápido para los socios de otros países. Tiene la certificación ISO 27001. Cloudflare es una empresa estadounidense, y los datos pueden tratarse fuera de la UE." },
          { type: "p", text: "Si sus normas exigen el alojamiento en la UE, usamos un proveedor europeo con su centro de datos en la UE, o los servidores de su entidad. La oferta indica el proveedor y la ubicación, de modo que conocen ambos antes de firmar." },
          { type: "p", text: "Esto se refiere al alojamiento. El gestor de contenidos, la copia de seguridad del código y la herramienta de IA pueden tratar datos fuera de la UE. Si sus normas lo excluyen, indíquenlo antes de la oferta para que podamos estudiar otras opciones." },
          { type: "p", text: "La cuenta de alojamiento y el dominio están a su nombre: nosotros los configuramos y ustedes aceptan el contrato. La web funciona allí. GitHub solo guarda una copia de seguridad del código." },
        ],
      },
      {
        id: "subprocessors",
        question: "¿Quién más trata datos?",
        short: "El proveedor de alojamiento y el gestor de contenidos que elegimos con ustedes, GitHub como copia de seguridad del código y Anthropic para la ayuda con IA en los textos. La oferta los nombra a todos.",
        answer: [
          { type: "p", text: "Esta es la configuración habitual de una Web de proyecto o una Web de instituto. La oferta enumera los proveedores de su web." },
          {
            type: "table",
            caption: "Proveedores habituales",
            head: ["Servicio", "Empresa", "Ubicación de los datos"],
            rows: [
              ["Web y registros del servidor", "Se elige con ustedes", "Indicada en la oferta, en la UE si lo exigen"],
              ["Gestor de contenidos (CMS)", "Se elige con ustedes, por ejemplo Sanity US Inc., Estados Unidos", "Con Sanity: Bélgica (principal) y Estados Unidos, con copias en caché en otros países"],
              ["Copia de seguridad e historial de versiones del código", "GitHub, Inc., Estados Unidos", "Estados Unidos y otros países"],
              ["Ayuda con IA para buscar información y redactar textos (Claude)", "Anthropic, Estados Unidos o Irlanda, según el contrato", "Indicada en la oferta"],
              ["Exportación mensual del contenido, con un plan de mantenimiento", "Indicada en la oferta", "UE"],
            ],
          },
          { type: "p", text: "GitHub guarda una copia de seguridad del código con todas las versiones anteriores, y nuestro equipo trabaja allí con él. No recibe datos de los visitantes de su web. Almacena los nombres y las direcciones de correo de las personas que trabajan en el código, y los textos que formen parte de él. La oferta indica de quién es la cuenta de GitHub y qué contrato se aplica." },
          { type: "p", text: "Sanity es una de las opciones para el gestor de contenidos. También podemos usar otro o desarrollar uno para su proyecto. La elección puede cambiar el precio, y la oferta la indica." },
          { type: "p", text: "Si eligen Sanity, sus condiciones estándar designan como parte contratante a Sanity US Inc., San Francisco. Sanity declara que su base de datos de contenidos funciona actualmente en Bélgica, en Google Cloud. También menciona Estados Unidos como lugar de tratamiento, y algunos de los proveedores que utiliza están allí. Su contrato de encargo del tratamiento incluye las cláusulas contractuales tipo de la UE." },
          { type: "p", text: "Sanity guarda el contenido de la web, incluidos los nombres o las fotos que publiquen, y las cuentas de su equipo editor. En una web estándar, los visitantes no se conectan a Sanity: el contenido, las imágenes y los archivos se copian a su alojamiento cuando se genera la web. Si su web necesita una conexión directa, la oferta lo indica." },
          { type: "p", text: ["La cuenta de Sanity es suya, y ustedes aceptan su contrato. ", { label: "Lista de subencargados de Sanity (en inglés)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "En una web estándar se tratan estos datos personales:" },
          {
            type: "table",
            caption: "Datos personales en una Web de proyecto o Web de instituto estándar",
            head: ["Datos", "Finalidad", "Destinatario"],
            rows: [
              ["Dirección IP y hora de acceso", "Entrega y seguridad", "Proveedor de alojamiento"],
              ["Datos del formulario de contacto", "Responder a la consulta", "Proveedor de alojamiento, un servicio de correo si hace falta y después su buzón"],
              ["Nombres, fotos y contactos que publican", "Contenido de su web", "Gestor de contenidos, proveedor de alojamiento y Anthropic, si se usa IA en textos que los contienen"],
              ["Nombres, correos y direcciones IP del equipo editor", "Acceso al gestor de contenidos", "Gestor de contenidos"],
            ],
          },
          { type: "p", text: "Una Plataforma puede tratar más datos. Elaboramos con ustedes la lista de esos campos antes de que empiece el diseño." },
        ],
      },
      {
        id: "ai",
        question: "¿Usan IA?",
        short: "Sí. Usamos Claude, de la empresa estadounidense Anthropic, para documentarnos y redactar borradores más rápido. Nuestro equipo la dirige y revisa cada texto.",
        answer: [
          { type: "p", text: "Nosotros fijamos el enfoque, contrastamos los datos con sus fuentes y editamos la redacción. Nada se publica hasta que ustedes lo aprueban." },
          { type: "p", text: "La oferta indica qué contrato se aplica y dónde se tratan los datos. Si no quieren que se use IA en sus textos, indíquenlo antes de la oferta. Esto puede cambiar el precio." },
        ],
      },
      {
        id: "processor-contract",
        question: "¿Hay un contrato de encargo del tratamiento (AV-Vertrag)?",
        short: "Sí. Interface Lab lo firma antes de acceder a datos personales por cuenta de su entidad. Pueden enviarnos su propio modelo.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Las cuentas con proveedores externos, como el de alojamiento, están a su nombre. Ustedes mismos aceptan en línea sus contratos estándar de encargo del tratamiento." },
        ],
      },
      {
        id: "cookies",
        question: "¿Necesita la web un aviso de cookies?",
        short: "No, tal como la entregamos por defecto: sin herramientas de análisis, sin vídeos ni mapas incrustados y sin tipografías de otras direcciones.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Si piden un servicio que requiere consentimiento, les avisamos antes de integrarlo, para que decida la persona delegada de protección de datos." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Accesibilidad",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "El nivel es el mismo en todas las opciones." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "¿Cómo hacen las pruebas y qué recibimos?",
        short: "Probamos a mano y con una herramienta, y entregamos un informe escrito. Es nuestra propia auditoría, no una independiente.",
        answer: [
          { type: "p", text: "Probamos cada tipo de página con el teclado, con un lector de pantalla, con una ampliación del 400\u00a0% y con un comprobador automático, y revisamos el contraste." },
          { type: "p", text: "El informe indica la fecha, las páginas, el método y los puntos pendientes. Pueden usarlo para su declaración de accesibilidad." },
          { type: "p", text: "Nuestra auditoría está incluida en todas las opciones. Si necesitan la de un organismo independiente, es una partida aparte." },
          { type: "p", text: ["Aún no hemos probado nuestra propia web con un lector de pantalla real. La ", { label: "declaración de accesibilidad", href: "/accessibility" }, " de esta web enumera todos los puntos pendientes."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "¿Qué sigue siendo responsabilidad nuestra?",
        short: "Ustedes publican la declaración de accesibilidad y responden del contenido que añadan después.",
        answer: [
          { type: "p", text: "Las imágenes, las tablas y los archivos PDF nuevos pueden crear nuevas barreras. Nuestra formación trata este punto." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Nuestro precio no incluye estas explicaciones. ", { label: "Qué normas de accesibilidad se aplican", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Seguridad y mantenimiento",
    questions: [
      {
        id: "updates",
        question: "¿Quién instala las actualizaciones?",
        short: "Interface Lab, hasta 30 días después del lanzamiento. Después eligen ustedes: un plan de mantenimiento, su servicio de informática o encargos sueltos.",
        answer: [
          { type: "p", text: `Su servicio de informática trabajaría con nuestras instrucciones escritas. Los encargos sueltos cuestan ${prices.hourly} por hora, y entre uno y otro nadie vigila la web.` },
          { type: "p", text: "Designen a una persona responsable antes del lanzamiento. Una web sin actualizaciones se convierte en un riesgo de seguridad." },
          {
            type: "table",
            caption: "Planes de mantenimiento, sin IVA",
            head: ["Concepto", care.name, carePlus.name],
            rows: [
              ["Precio", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Actualizaciones", "Cuatro rondas al año, más las correcciones de seguridad críticas", "Cada mes, más las correcciones de seguridad críticas"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Trabajo adicional", `${prices.hourly} por hora, previo acuerdo por escrito`, `${prices.hourly} por hora, previo acuerdo por escrito`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Qué incluye cada plan", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "¿Quién guarda copias de seguridad?",
        short: "El proveedor de alojamiento hace copias de la web, según lo indicado en la oferta. GitHub guarda el código. El contenido del gestor de contenidos necesita su propia exportación.",
        answer: [
          { type: "p", text: "La oferta indica cada cuánto hace copias el proveedor de alojamiento y cuánto tiempo las conserva. GitHub guarda todas las versiones anteriores del código, pero no el contenido del gestor de contenidos." },
          { type: "p", text: "Nuestros planes de mantenimiento incluyen una exportación mensual de su contenido, y las doce últimas se guardan en la UE. Sin plan, su equipo tiene que exportar el contenido por su cuenta, salvo que la oferta indique otra copia de seguridad." },
        ],
      },
      {
        id: "incidents",
        question: "¿Qué ocurre si hay un incidente de seguridad?",
        short: "Les avisamos por correo sin dilación indebida cuando tenemos conocimiento de un incidente que afecta a su web o a sus datos.",
        answer: [
          { type: "p", text: "Les decimos qué sabemos, qué estamos haciendo y qué tienen que decidir. El contrato de encargo del tratamiento contiene los detalles." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Derechos y entrega",
    questions: [
      {
        id: "rights",
        question: "¿De quién son el código y el diseño?",
        short: "De ustedes: con el pago final les cedemos los derechos de explotación de lo que creamos para ustedes. Algunas partes, como el software de código abierto, mantienen sus propias condiciones.",
        answer: [
          { type: "p", text: `Hasta el pago final, el trabajo pertenece a ${company.legalName}. Pueden utilizar la web desde su lanzamiento.` },
          { type: "p", text: "Las tipografías o imágenes compradas también mantienen sus propias condiciones, igual que el gestor de contenidos si es un servicio por suscripción. La oferta enumera estas partes." },
        ],
      },
      {
        id: "handover",
        question: "¿Qué recibimos?",
        short: "Código, archivos de diseño, cuentas, instrucciones, el informe de accesibilidad y una sesión de formación. Con ello puede continuar otro proveedor.",
        answer: [
          { type: "p", text: "El código fuente incluye su historial de cambios. Las cuentas de alojamiento, de dominio y, en su caso, del gestor de contenidos por suscripción están a su nombre. Si desarrollamos nosotros el gestor de contenidos, reciben su código. Las instrucciones se entregan por escrito y explican cómo editar y actualizar la web. La formación es para su equipo editor." },
        ],
      },
      {
        id: "continuity",
        question: "¿Y si Interface Lab cesa su actividad?",
        short: "Su web no funciona en nuestros servidores. El alojamiento y el dominio están a su nombre, y otra empresa puede continuar el desarrollo.",
        answer: [
          { type: "p", text: "Con la entrega reciben el código y las instrucciones, y el contenido se puede exportar del gestor de contenidos. Elegimos la tecnología para cada proyecto, por ejemplo Next.js o Astro. La oferta la indica, para que otra empresa sepa con qué va a trabajar." },
          { type: "p", text: "Lo mismo vale si quieren dejar de trabajar con nosotros. Retiran nuestros accesos y no necesitan ningún permiso nuestro." },
          { type: "p", text: "Somos una empresa joven, así que la pregunta es legítima. Completen la entrega en el lanzamiento, aunque contraten el mantenimiento con nosotros." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Documentos",
    questions: [
      {
        id: "available-documents",
        question: "¿Qué podemos solicitar?",
        short: "Una oferta por escrito, tras la primera llamada. Los datos de nuestra empresa son públicos en el Registro Mercantil de Estonia.",
        answer: [
          { type: "p", text: [`Busquen el número ${company.registerNumber} en el registro. También son públicos: `, links.legalNotice, ", ", links.privacy, " y la ", { label: "declaración de accesibilidad", href: "/accessibility" }, " de esta web."] },
        ],
      },
      {
        id: "missing-question",
        question: "¿Falta su pregunta?",
        short: ["Escriban a ", links.email, " o envíen su propia lista de comprobación. La rellenamos, incluidos los puntos que no cumplimos."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Para contratación y protección de datos",
  lead: "Si en su entidad quieren encargarnos una web, aquí están las respuestas para contratación, protección de datos, informática y accesibilidad.",
  companyLine: `${company.legalName}, n.º de registro ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: información para contratación y protección de datos",
      /** Add the canonical address after this sentence. */
      body: "Esta página responde a preguntas sobre precio, alojamiento, datos personales, accesibilidad y entrega de una web de Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Preguntas: ${company.email}`,
};
