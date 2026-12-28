import type { Meta, Section } from "../en/types";
import { company, links } from "./shared";

const meta: Meta = {
  title: "Privacidad",
  description: "Este sitio web no usa cookies ni herramientas de análisis. Qué datos tratan el alojamiento y nuestro correo, con qué base jurídica, y sus derechos.",
  path: "/privacy",
};

const sections: Section[] = [
  {
    id: "short",
    title: "En resumen",
    body: [
      {
        type: "list",
        items: [
          "Este sitio web no usa cookies ni guarda nada en su dispositivo.",
          "No usa herramientas de análisis ni carga nada de sitios web de otras empresas.",
          "El proveedor de alojamiento trata su dirección IP, porque sin ella no puede entregar una página.",
          "Si nos escribe, usamos lo que envía para responderle.",
        ],
      },
    ],
  },
  {
    id: "controller",
    title: "Quién es el responsable",
    body: [
      { type: "p", text: [`${company.legalName}, ${company.street}, ${company.city}, ${company.country}, representada por ${company.representative}. Correo electrónico: `, links.email] },
    ],
  },
  {
    id: "visit",
    title: "Cuando visita este sitio web",
    body: [
      { type: "p", text: "Su navegador envía datos técnicos al servidor: su dirección IP, la fecha y la hora, la página solicitada y el tipo de navegador y de sistema operativo. El proveedor de alojamiento necesita estos datos para entregar la página y detectar ataques." },
      { type: "p", text: "La base jurídica es nuestro interés legítimo en un sitio web operativo y seguro: artículo 6, apartado 1, letra f), del RGPD." },
      { type: "p", text: ["Este sitio web está alojado en Cloudflare, Inc., 101 Townsend St., San Francisco, Estados Unidos. Cloudflare entrega cada página desde uno de sus centros de datos, normalmente uno cercano a usted. Por eso, sus datos pueden tratarse fuera del Espacio Económico Europeo, también en Estados Unidos. Las condiciones de Cloudflare incluyen un contrato de encargo del tratamiento. Para las transferencias a Estados Unidos se basa en el Marco de Privacidad de Datos UE-EE.\u00a0UU. y, si este no se aplica, en las cláusulas contractuales tipo de la UE. ", { label: "Contrato de encargo del tratamiento de Cloudflare (en inglés)", href: "https://www.cloudflare.com/cloudflare-customer-dpa/" }, "."] },
      { type: "p", text: "No guardamos registros de servidor propios. Cloudflare nos muestra totales, como el número de solicitudes y los países de los que proceden." },
    ],
  },
  {
    id: "form",
    title: "Cuando usa el formulario de contacto",
    body: [
      { type: "p", text: "El formulario funciona solo en su navegador. Pasa sus datos a un correo y abre su programa de correo. No recibimos nada hasta que usted envía ese correo." },
    ],
  },
  {
    id: "email",
    title: "Cuando nos envía un correo",
    body: [
      { type: "p", text: "Tratamos su dirección, su nombre y su mensaje para responderle y, si lo desea, preparar una oferta. Nuestro proveedor de correo trata estos mensajes por encargo nuestro." },
      { type: "p", text: ["Nuestro proveedor de correo es Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chipre. Sus condiciones incluyen un contrato de encargo del tratamiento. Hostinger recurre a otras empresas para prestar sus servicios. Si los datos salen del Espacio Económico Europeo, el contrato aplica las cláusulas contractuales tipo de la UE. ", { label: "Contrato de encargo del tratamiento de Hostinger (en inglés)", href: "https://www.hostinger.com/legal/dpa" }, "."] },
      { type: "p", text: "La base jurídica es el artículo 6, apartado 1, letra b), del RGPD si su mensaje se refiere a un contrato o a una oferta. En los demás casos es nuestro interés legítimo en responderle: artículo 6, apartado 1, letra f), del RGPD." },
      { type: "p", text: "Borramos las consultas cuando están resueltas y ninguna ley nos obliga a conservarlas. Los contratos y las facturas se conservan durante los plazos legales." },
    ],
  },
  {
    id: "links",
    title: "Enlaces a otros sitios web",
    body: [
      { type: "p", text: "Otros sitios web solo reciben datos cuando usted sigue un enlace hacia ellos. Entonces se aplican sus propias normas de privacidad." },
    ],
  },
  {
    id: "rights",
    title: "Sus derechos",
    body: [
      { type: "p", text: "Puede solicitarnos el acceso a sus datos, su rectificación o supresión, la limitación del tratamiento y una copia en un formato de uso común. Puede oponerse al tratamiento basado en nuestro interés legítimo. Basta con un correo." },
      { type: "p", text: ["También puede presentar una reclamación ante una autoridad de control, por ejemplo la del lugar donde vive. En Estonia es la ", { label: "Inspección de Protección de Datos (Andmekaitse Inspektsioon)", href: "https://www.aki.ee/en" }, " (en inglés)."] },
      { type: "p", text: "No tiene obligación de facilitarnos ningún dato, pero sin una dirección de respuesta no podemos contestar. No tomamos decisiones automatizadas sobre usted." },
    ],
  },
];

export const privacy = {
  meta,
  title: "Privacidad",
  lead: "Qué ocurre con sus datos cuando lee este sitio web o nos escribe.",
  updated: "2026-12-28",
  languageChoice: "Cuando usted abre la página de inicio, el servidor elige el idioma según el de su navegador y según su país. No guarda estos datos.",
  sections,
};
