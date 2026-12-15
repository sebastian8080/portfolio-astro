// src/config/services.ts
// Fuente única de los servicios del sitio. La usan /servicios, la home
// (galería y schema), la barra lateral del blog y el schema JSON-LD.
// Para añadir un servicio nuevo basta con agregarlo aquí y crear su página
// en src/pages/servicios/<slug>.astro.

export interface ServiceGuide {
  /** Clase de Font Awesome del icono. */
  icon: string;
  /** Situación del cliente con la que se identifica este servicio. */
  situation: string;
}

export interface Service {
  /** Coincide con el nombre del archivo en src/pages/servicios/. */
  slug: string;
  nombre: string;
  descripcion: string;
  highlights: string[];
  /** Imagen de la tarjeta en /servicios y en la barra del blog. */
  imagen: string;
  /** Imagen de la galería de la home (si difiere de `imagen`). */
  imagenHome?: string;
  icono: string;
  color: string;
  /** Tarjeta de la guía "¿No sabes qué servicio necesitas?". */
  guide: ServiceGuide;
}

export const services: Service[] = [
  {
    slug: "desarrollo-web-profesional",
    nombre: "Desarrollo Web Profesional",
    descripcion:
      "Creamos sitios web modernos, responsivos y optimizados para cualquier dispositivo, enfocados en la experiencia de usuario y la estética.",
    highlights: [
      "Diseño a medida, sin plantillas genéricas",
      "Sitios rápidos (95+ en PageSpeed)",
      "Responsivo en cualquier dispositivo",
    ],
    imagen: "/assets/desarrollo-web-profesional.webp",
    icono: "fas fa-laptop-code",
    color: "bg-blue-500",
    guide: {
      icon: "fa-solid fa-globe",
      situation: "No tengo un sitio web (o el que tengo ya quedó obsoleto)",
    },
  },
  {
    slug: "desarrollo-aplicaciones-web",
    nombre: "Aplicaciones Web",
    descripcion:
      "Desarrollo aplicaciones web y software a medida: sistemas de gestión, paneles y portales que ordenan tus procesos.",
    highlights: [
      "Laravel, Next.js, Astro y MySQL",
      "Desarrollo por etapas con entregas parciales",
      "Código y accesos a tu nombre",
    ],
    imagen: "/assets/desarrollo-aplicaciones-web.webp",
    icono: "fas fa-gears",
    color: "bg-orange-500",
    guide: {
      icon: "fa-solid fa-gears",
      situation: "Necesito un sistema o una herramienta a medida para mi negocio",
    },
  },
  {
    slug: "posicionamiento-seo",
    nombre: "Consultoría SEO",
    descripcion:
      "Mejoramos la visibilidad de tu sitio web en los motores de búsqueda para atraer más tráfico orgánico y clientes potenciales.",
    highlights: [
      "SEO on-page y estrategia de contenido",
      "Link building y análisis de competencia",
      "Reportes claros de tráfico y posiciones",
    ],
    imagen: "/assets/optimizacion-motores-busqueda-seo.webp",
    icono: "fas fa-search",
    color: "bg-green-500",
    guide: {
      icon: "fa-solid fa-magnifying-glass-chart",
      situation: "Tengo un sitio, pero no aparece en Google ni me trae clientes",
    },
  },
  {
    slug: "seo-local",
    nombre: "SEO Local",
    descripcion:
      "Optimizo tu ficha de Google Business Profile, tus reseñas y tus directorios para que aparezcas en Google Maps cuando te buscan cerca.",
    highlights: [
      "Google Business Profile optimizado",
      "Sistema para pedir y responder reseñas",
      "Alta en Bing Places y Yelp",
    ],
    imagen: "/assets/optimizacion-motores-busqueda-seo.webp",
    icono: "fas fa-location-dot",
    color: "bg-red-500",
    guide: {
      icon: "fa-solid fa-location-dot",
      situation: "Tengo un negocio local y no aparezco en Google Maps",
    },
  },
  {
    slug: "auditoria-tecnica",
    nombre: "Auditoría Técnica",
    descripcion:
      "Identificar y solucionar los problemas técnicos de SEO que afectan la visibilidad de un sitio web.",
    highlights: [
      "Revisión de Core Web Vitals y velocidad",
      "Detección de errores de indexación",
      "Informe priorizado con plan de acción",
    ],
    imagen: "/assets/servicio-de-auditoria-tecnica.webp",
    imagenHome: "/assets/auditoria-tecnica.webp",
    icono: "fa-solid fa-bug",
    color: "bg-purple-500",
    guide: {
      icon: "fa-solid fa-bug",
      situation: "Mi sitio es lento o tiene errores que no sé identificar",
    },
  },
];

/** URL relativa de la página de un servicio. */
export const serviceUrl = (service: Pick<Service, "slug">): string =>
  `/servicios/${service.slug}`;

export const getFeaturedServices = (limit: number = 3) =>
  services.slice(0, limit).map((service) => ({
    ...service,
    url: serviceUrl(service),
  }));

export const getServiceBySlug = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug);
