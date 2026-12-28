import type { Guide } from "../../en/types";
import { legal } from "../legal-facts";

export const specificationGuide: Guide = {
  slug: "website-specification",
  meta: {
    title: "Qué incluir en el pliego de una web de investigación",
    description: "Diez puntos para el pliego técnico de una web de investigación (en Alemania, Leistungsbeschreibung), con frases para copiar y adaptar.",
    path: "/guides/website-specification",
  },
  title: "Qué incluir en el pliego de una web de investigación",
  shortAnswer: "Para una web pequeña bastan de dos a cuatro páginas. Indique la finalidad, los tipos de página, los requisitos fijos y lo que comprobará antes de pagar. Deje la solución técnica al proveedor, salvo que su servicio de informática haya fijado una.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      id: "why",
      title: "¿Por qué redactar un pliego para una web pequeña?",
      body: [
        { type: "p", text: "Sin pliego, tres proveedores ofrecerán tres webs distintas. No podrá comparar los precios, y puede que el servicio de contratación devuelva el expediente." },
        { type: "p", text: "Las instituciones alemanas llaman a este documento Leistungsbeschreibung. Las frases entre comillas que siguen son ejemplos. Cópielas y cambie lo que no encaje." },
      ],
    },
    {
      id: "purpose",
      title: "1. Finalidad y público",
      body: [
        { type: "p", text: "Describa el proyecto en dos frases y nombre después a los destinatarios por orden de importancia. «Cualquiera que se interese por nuestra investigación» no ayuda a quien diseña." },
        { type: "note", text: "«La web informa a los hospitales sobre el estudio y ofrece a los socios un lugar para publicar resultados. Se dirige sobre todo al personal clínico. La prensa y la entidad financiadora van en segundo lugar»." },
      ],
    },
    {
      id: "content",
      title: "2. Tipos de página y contenido",
      body: [
        { type: "p", text: "Enumere los tipos de página, por ejemplo inicio, noticia, evento, persona, publicación y página de texto. Añada cuántas entradas prevé el primer año, quién entrega los textos y las imágenes, y en qué idiomas." },
        { type: "note", text: "«La web está en inglés y alemán. El cliente entrega todos los textos en ambos idiomas. El proveedor introduce las primeras 20 páginas»." },
      ],
    },
    {
      id: "editing",
      title: "3. Edición",
      body: [
        { type: "p", text: "Indique cuántas personas van a editar, con qué frecuencia y qué deben poder cambiar. Si su servicio de informática solo da soporte a un sistema, nómbrelo aquí. Este requisito puede excluir a muchos proveedores, así que compruebe que es una norma real." },
      ],
    },
    {
      id: "data",
      title: "4. Alojamiento y datos personales",
      body: [
        { type: "p", text: "Hable con la persona delegada de protección de datos antes de escribir esta parte. Pregunte dónde se pueden guardar los datos y qué servicios externos están permitidos." },
        { type: "p", text: legal.cookieConsent.text },
        { type: "p", text: legal.processorContract.text },
        { type: "note", text: "«La web se aloja en la UE. No carga tipografías, scripts, mapas ni vídeos de terceros antes de que el visitante dé su consentimiento. La oferta enumera todos los proveedores que tratan datos personales, con su ubicación»." },
      ],
    },
    {
      id: "accessibility",
      title: "5. Accesibilidad",
      body: [
        { type: "p", text: "Indique una norma, un nivel y una prueba. Nadie puede comprobar la frase «La web debe ser accesible»." },
        { type: "p", text: legal.wcagLegalVersion.text },
        { type: "p", text: ["Indique también quién hace las pruebas. Una prueba del proveedor y una auditoría de un tercero no tienen el mismo precio ni el mismo peso. Más información: ", { label: "qué normas de accesibilidad se aplican a una web de investigación", href: "/guides/website-accessibility-rules" }, "."] },
        { type: "note", text: "«La web cumple los requisitos para sitios web de la EN 301 549 v3.2.1 y las WCAG 2.2, nivel AA. El proveedor hace pruebas con teclado, lector de pantalla y una herramienta automática, y entrega un informe con fecha y puntos pendientes»." },
      ],
    },
    {
      id: "funder",
      title: "6. Requisitos de la entidad financiadora",
      body: [
        { type: "p", text: "Copie el texto exacto y las normas sobre logotipos de su acuerdo de subvención. A menudo los socios recuerdan una versión anterior." },
        { type: "p", text: legal.euEmblem.text },
      ],
    },
    {
      id: "dates",
      title: "7. Fechas",
      body: [
        { type: "p", text: "Indique la fecha en que la web debe estar en línea, y el motivo. Después cuente hacia atrás. Incluya en el plan sus propias aprobaciones, porque pueden tardar más que el diseño." },
        { type: "note", text: "«La web debe estar en línea el 30 de junio, porque vence el plazo de un informe para la entidad financiadora. El cliente comenta los borradores en un plazo de diez días laborables»." },
      ],
    },
    {
      id: "acceptance",
      title: "8. Aceptación y pago",
      body: [
        { type: "p", text: "Ponga por escrito qué comprobará antes de aceptar el trabajo. Así ambas partes evitan una discusión sobre gustos al final. Por ejemplo:" },
        {
          type: "list",
          items: [
            "Todos los tipos de página acordados funcionan en móvil y ordenador.",
            "Dos personas de su equipo editor han publicado una página sin ayuda.",
            "El informe de accesibilidad se ha entregado y sus puntos pendientes están acordados.",
            "Antes del consentimiento, la web no se conecta con ningún tercero.",
          ],
        },
        { type: "p", text: "Vincule cada pago a un entregable que haya aceptado." },
        { type: "p", text: legal.advancePayment.text },
      ],
    },
    {
      id: "after",
      title: "9. ¿Quién aloja la web cuando acaba el proyecto?",
      body: [
        { type: "p", text: "Decídalo ahora y póngalo por escrito. Indique cuánto tiempo debe seguir en línea la web y quién es responsable cuando el equipo del proyecto ya no exista. Pida el alojamiento y el mantenimiento como un precio anual aparte." },
        { type: "note", text: "«La web permanece en línea durante cinco años tras el final del proyecto. La oferta indica el coste anual del alojamiento, las actualizaciones y las copias de seguridad»." },
      ],
    },
    {
      id: "handover",
      title: "10. Derechos y entrega",
      body: [
        { type: "p", text: "Enumere lo que quiere recibir: código fuente, archivos de diseño, acceso a todas las cuentas e instrucciones por escrito. Registre el dominio y el alojamiento a nombre de su entidad desde el primer día." },
        { type: "note", text: "«Con el pago final, el cliente recibe todos los derechos sobre el código y el diseño creados para este encargo. Otro proveedor debe poder continuar el trabajo con los documentos entregados»." },
      ],
    },
    {
      id: "compare",
      title: "¿Cómo comparamos las ofertas?",
      body: [
        { type: "p", text: ["Fije los criterios antes de que lleguen las ofertas. Dos convocatorias publicadas muestran cómo lo hacen otros proyectos. El ", { label: "ZOE Institute (PDF, en inglés)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" }, " dio un 40\u00a0% al precio, un 30\u00a0% a la experiencia y los conocimientos técnicos, y un 10\u00a0% a cada uno de estos puntos: experiencia en proyectos públicos o de la UE, idioma y diseño inclusivo y sin barreras. ", { label: "OPERAS (PDF, en inglés)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" }, " dio 30 puntos al precio y 14 a cada uno de estos tres: accesibilidad, diseño y plan de ejecución."] },
        { type: "p", text: ["Para un encargo pequeño puede bastar una tabla con el precio, lo que falta y las preguntas abiertas. Su servicio de contratación sabe qué formato necesita. Para el presupuesto, vea ", { label: "cuánto cuesta la web de un proyecto de investigación", href: "/guides/research-project-website-cost" }, "."] },
      ],
    },
  ],
  sources: [
    { label: "ZOE Institute: anuncio de licitación, 2025 (PDF, en inglés)", href: "https://zoe-institut.de/wp-content/uploads/2025/03/2025-OJS062-00201687-en-ts.pdf" },
    { label: "OPERAS: solicitud de propuestas, junio de 2026 (PDF, en inglés)", href: "https://operas-eu.org/wp-content/uploads/2026/06/EDCH-RfP-202606.pdf" },
    ...legal.wcagLegalVersion.sources,
    ...legal.cookieConsent.sources,
    ...legal.processorContract.sources,
    ...legal.advancePayment.sources,
    ...legal.euEmblem.sources,
  ],
  sourcesChecked: "2026-12-25",
  related: {
    title: "Nuestras respuestas a estos puntos",
    text: "Alojamiento, datos personales, accesibilidad y entrega en Interface Lab, en una página.",
    link: { label: "Para contratación y protección de datos", href: "/procurement" },
  },
};
