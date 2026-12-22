// src/lib/schema.ts
// Helpers de datos estructurados (JSON-LD).
//
// Todas las páginas describen a la misma persona y al mismo negocio. Para que
// Google y los motores de IA los reconozcan como una sola entidad, cada uno
// tiene un `@id` fijo y las demás piezas de schema lo referencian en lugar de
// repetir sus datos.

import { services, serviceUrl } from "../config/services";

const SITE = import.meta.env.SITE ?? "https://sebasarmijos.dev";

/** Convierte una ruta relativa en URL absoluta del sitio. */
export const absoluteUrl = (path: string): string =>
  new URL(path, SITE).toString();

export const PERSON_ID = absoluteUrl("/#person");
export const WEBSITE_ID = absoluteUrl("/#website");
export const BUSINESS_ID = absoluteUrl("/#business");

export const CONTACT = {
  email: "contacto@sebasarmijos.dev",
  telephone: "+593964085651",
} as const;

export const SAME_AS = [
  "https://www.linkedin.com/in/sebastian-armijos-467b171b2/",
  "https://github.com/sebastian8080",
  "https://www.facebook.com/sebastian.armijos.56/",
  "https://www.instagram.com/sebastian.armijos/",
];

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Cuenca",
  addressRegion: "Azuay",
  addressCountry: "EC",
} as const;

/** Mercados atendidos: Ecuador y negocios hispanos en EE. UU. */
export const AREA_SERVED = [
  { "@type": "Country", name: "Ecuador" },
  { "@type": "Country", name: "United States" },
];

type JsonLd = Record<string, unknown>;

/** Referencia corta a una entidad ya definida. */
const ref = (id: string) => ({ "@id": id });

/** Nombre del sitio que Google muestra encima de cada resultado. */
export const websiteSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Sebastián Armijos",
  alternateName: ["Sebastián Armijos | Desarrollador Web", "sebasarmijos.dev"],
  url: absoluteUrl("/"),
  inLanguage: "es",
  publisher: ref(PERSON_ID),
});

export const personSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Sebastián Armijos",
  url: absoluteUrl("/sobre-mi"),
  image: absoluteUrl("/assets/perfil-sebastian-armijos.webp"),
  jobTitle: "Desarrollador web y consultor SEO",
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  address: ADDRESS,
  worksFor: ref(BUSINESS_ID),
  sameAs: SAME_AS,
});

export const businessSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: "Sebastián Armijos — Desarrollador Web en Cuenca",
  url: absoluteUrl("/"),
  image: absoluteUrl("/assets/poster-home-banner.jpg"),
  telephone: CONTACT.telephone,
  email: CONTACT.email,
  description:
    "Desarrollador web y consultor SEO en Cuenca, Ecuador. Sitios web a medida, aplicaciones web y posicionamiento SEO para negocios de Ecuador y negocios hispanos en Estados Unidos.",
  address: ADDRESS,
  geo: { "@type": "GeoCoordinates", latitude: -2.9001, longitude: -79.0059 },
  areaServed: AREA_SERVED,
  founder: ref(PERSON_ID),
  priceRange: "$$",
  sameAs: SAME_AS,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de desarrollo web y SEO",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.nombre,
        url: absoluteUrl(serviceUrl(service)),
      },
    })),
  },
});

interface ServiceSchemaInput {
  name: string;
  description: string;
  /** Ruta relativa de la página, p. ej. Astro.url.pathname. */
  path: string;
  serviceType?: string;
  /** Solo si la página se dirige a un mercado concreto. */
  areaServed?: typeof AREA_SERVED;
}

export const serviceSchema = ({
  name,
  description,
  path,
  serviceType = name,
  areaServed = AREA_SERVED,
}: ServiceSchemaInput): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType,
  description,
  url: absoluteUrl(path),
  areaServed,
  provider: ref(BUSINESS_ID),
});

/** Lista de servicios para /servicios. */
export const serviceListSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.nombre,
      description: service.descripcion,
      url: absoluteUrl(serviceUrl(service)),
      provider: ref(BUSINESS_ID),
      areaServed: AREA_SERVED,
    },
  })),
});
