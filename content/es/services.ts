import type { Link, Meta, RichText } from "../en/types";
import { buttons } from "./shared";

const meta: Meta = {
  title: "Diseño, desarrollo y mantenimiento web para investigación",
  description: "Qué hacemos para proyectos e institutos de investigación: diseño web, desarrollo, pruebas de accesibilidad, mantenimiento y migración de webs.",
  path: "/services",
};

type Service = {
  /** Also names the picture: components/Picture.tsx. */
  id: "design" | "build" | "accessibility" | "maintenance" | "migration";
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
    title: "Diseño",
    text: "Ocho socios envían ocho logotipos y una carpeta de textos. Ponemos orden y después diseñamos cada tipo de página.",
    receive: "la estructura de páginas y los diseños aprobados.",
    details: "Primero averiguamos quién visita la web y qué busca. Los diseños cubren móvil y ordenador. A partir de la Web de instituto, recibe también un logotipo y un manual de marca.",
    need: "una persona que reúna todos los comentarios y decida.",
  },
  {
    id: "build",
    title: "Desarrollo",
    text: "Su equipo debería poder publicar una noticia sin llamar a un servicio técnico. Trabajamos con Next.js y un gestor de contenidos adecuado para su equipo.",
    receive: "la web, su código, las instrucciones y la formación.",
    details: "El gestor de contenidos puede ser Sanity, otro producto o uno hecho a medida. Tiene campos para noticias, personas, eventos y publicaciones. El diseño se mantiene intacto aunque editen muchas personas.",
    need: "textos o notas, imágenes y una persona del futuro equipo editor que pruebe pronto el sistema.",
  },
  {
    id: "accessibility",
    title: "Accesibilidad",
    text: "Una declaración de accesibilidad debe basarse en hechos. Probamos las páginas terminadas con teclado, lector de pantalla y una herramienta automática.",
    receive: "un informe con fecha, método y puntos pendientes.",
    details: [
      "Los hechos: qué se ha probado, cuándo y qué queda pendiente. También revisamos antes el contraste y la estructura, ya en el diseño. ",
      { label: "Cómo probamos la accesibilidad", href: "/procurement#accessibility" },
    ],
    need: "las normas que se aplican a su entidad, confirmadas por su servicio jurídico.",
  },
  {
    id: "maintenance",
    title: "Mantenimiento",
    text: "La subvención termina, pero la web sigue en línea. Instalamos actualizaciones, vigilamos la web y hacemos pequeños cambios.",
    receive: "un plan, o trabajo por horas.",
    link: { label: "Precios de mantenimiento", href: "/pricing#maintenance" },
    details: "Si su servicio de informática puede encargarse, déjelo en sus manos.",
    need: "el nombre de la persona que responde de la web después del proyecto.",
  },
  {
    id: "migration",
    title: "Migración",
    text: "Nadie da soporte al sistema antiguo, o nadie tiene la contraseña. Trasladamos las páginas acordadas y redirigimos sus enlaces antiguos.",
    limit: "Incluida en las tres opciones.",
    receive: "un inventario de páginas, el contenido trasladado y las redirecciones.",
    details: [
      "Hacemos una lista de las páginas existentes y acordamos con usted cuáles se conservan. Si controla la dirección antigua, los enlaces a las páginas trasladadas llevan a las nuevas. La oferta indica cuántas páginas trasladamos. ",
      { label: "Qué incluye cada opción", href: "/pricing#included" },
    ],
    need: "acceso a la web antigua o a su alojamiento, y una decisión sobre lo que se puede borrar. Sin acceso, primero buscamos otra vía.",
  },
];

export const services = {
  meta,
  title: "Qué hacemos para proyectos e institutos",
  lead: "Cada servicio termina con algo que usted conserva.",
  labels: { receive: "Usted recibe:", need: "Necesitamos de usted:", fold: "Detalles y su aportación" },
  items,
  closing: { title: "Vea cuánto cuesta", action: buttons.seePrices },
};
