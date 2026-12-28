# Plan SEO de keywords: sebasarmijos.dev

> Brief para Claude Code. Fecha de la investigación: 13 dic 2026.
> Fuente: Planificador de palabras clave de Google Ads (idioma español), cruzado con el sitemap actual del sitio.
> Objetivo: crear y actualizar páginas y artículos para captar las keywords con demanda en **Ecuador** y en el **mercado hispano de EE.UU.**

---

## 0. Instrucciones para Claude Code

1. **Antes de tocar nada**, explora el proyecto: framework (probablemente Astro), dónde viven las páginas de servicios, el blog (colección de contenido), el layout/SEO component (title, meta description, canonical, schema), el sitemap y los estilos o componentes reutilizables. Resume lo que encuentres en 5–10 líneas.
2. Trabaja **por fases y por tarea** (sección 4). Ve una tarea a la vez, en una rama o commit separado por tarea, con mensajes claros (ej. `seo: home title/H1 con "diseño web"`).
3. **Reutiliza** los componentes, layouts y estilos existentes. No introduzcas dependencias nuevas sin preguntar.
4. **Contenido:**
   - Todo en español neutro, con tono profesional y cercano, en primera persona (marca personal de Sebastián Armijos).
   - No inventes datos: nada de clientes, casos de éxito, cifras, testimonios ni precios que no estén ya en el sitio. Si una página necesita precios o casos, deja un `<!-- TODO: confirmar con Sebastián -->` visible en el código.
   - Una keyword principal por página, en: title (≤ 60 caracteres), meta description (≤ 155), H1, primer párrafo, slug y al menos un H2. Las secundarias van en H2, H3 y FAQs, de forma natural y sin relleno.
   - Añade enlaces internos entre las páginas relacionadas (ver el mapa de enlaces en la sección 5).
   - Las páginas nuevas de servicio llevan schema `Service` + `FAQPage` si hay FAQs, siguiendo el patrón de schema que ya use el sitio. Los artículos llevan `BlogPosting`/`Article`.
5. **No cambies slugs existentes.** Si algo parece requerir un cambio de URL, pregunta primero; si se aprueba, añade una redirección 301.
6. Después de cada tarea: corre el build y verifica que no haya errores, que la página nueva salga en el sitemap y que title, H1 y meta sean los indicados.
7. Al terminar cada fase, entrega un resumen: archivos tocados, keyword objetivo de cada página y los TODO pendientes.
8. Marca las casillas de este archivo (`- [x]`) a medida que completes tareas.

---

## Decisiones (13 dic 2026)

- **EE.UU.:** sí se atiende al mercado hispano de EE.UU. Estrategia en la sección 7.
- **1.3:** `/servicios/posicionamiento-seo` pasa a enfoque **"Consultor SEO"** (sin cambiar el slug).
- **Datos de confianza:** se retiraron "+50 proyectos", "24/7", "A+" y "Resultados garantizados" de `/servicios/desarrollo-web-profesional`, y "Experto SEO" del schema de la home. Se reemplazaron por afirmaciones verificables.
- **2.4 Precios:** queda en pausa hasta tener rangos confirmados.
- **Titles sin sufijo de marca** (15 dic 2026): no se añade "| Sebastián Armijos" al final de los titles; ese espacio es para la keyword. El nombre del sitio en Google sale del schema `WebSite`. Solo `/sobre-mi` lo lleva, porque ahí es el tema.
- **Precios para EE.UU.** (22 dic 2026): confirmados para la landing 2.3: landing page desde $600, web informativa desde $1.200 y web con blog y SEO desde $2.200.
- **Sitios bilingües** (22 dic 2026): no se ofrecen por ahora en la landing 2.3.
- **3.5:** no se crea como artículo nuevo. Se amplía `/blog/servicios-posicionamiento-seo-ecuador` o se enfoca solo en "agencia de diseño web", para no competir con los artículos existentes.
- **3.3 cambia de enfoque** (25 dic 2026): pasa de "SEO local" a "cómo aparecer en Google Maps" para no competir con `/servicios/seo-local`. En los enlaces internos, el texto "SEO local" apunta siempre a la página de servicio.
- **3.1 se centra en el papel del SEO junto a los demás canales** (26 dic 2026): no desarrolla qué es el SEO, precios ni contratación, para no competir con `/blog/servicios-posicionamiento-seo-ecuador`. La comparación SEO vs SEM queda para el 3.2.
- **Precios de SEO para Ecuador** (28 dic 2026): auditoría inicial $150 (pago único, se descuenta del primer mes) y Plan Básico $250 al mes, mínimo 3 meses. No incluyen IVA. La auditoría se entrega en 5 días hábiles desde el pago y los accesos; las 48 horas quedan solo para la revisión rápida gratuita. Lo demás y EE. UU. se cotizan aparte. Se leen de `src/config/pricing.ts`. Los tres planes anteriores se retiran.
- **Revisión rápida gratuita** (28 dic 2026): sustituye a la "auditoría gratuita" del formulario, para no chocar con la auditoría de pago.
- [x] **Fase 0 (bases técnicas), completada en la rama `seo/plan-keywords`:** va antes de la Fase 1. Para verificar cada tarea: `npm run build && npm run check:seo`. Incluye centralizar los servicios en `src/config/services.ts`, crear componentes de servicio reutilizables, un helper de schema con `@id`, los props `noindex`/`ogImage` en el layout, corregir `llms.txt`, el `<main>` anidado, el LCP lazy, la imagen OG por defecto y `og:locale`, y un script de verificación del build.

---

## 1. Notas sobre los datos

- Los volúmenes son búsquedas mensuales promedio. Con volúmenes bajos Google redondea en rangos, así que un salto de 10 a 20 aparece como +100%. Toma como fiables las tendencias de términos con 100 búsquedas o más.
- En **EE.UU.** hubo un pico en dic 2025 que infla los promedios de 12 meses. Para EE.UU. usa la columna **"Ago–nov 2026"**, que es la demanda actual.

---

## 2. Datos de keywords

### 2.1 Ecuador (dic 2025 – nov 2026)

**En subida u óptimas**

| Keyword | Búsq./mes | 3 meses | Interanual | Cobertura actual |
|---|---|---|---|---|
| diseño de páginas web | 320 | +23% | −18% | Sí: title de /servicios/desarrollo-web-profesional |
| aplicaciones web | 210 | 0% | −34% | No |
| desarrollo de aplicaciones web | 50 | +67% | −29% | No |
| diseño ux ui | 170 | +24% | +24% | No |
| diseño de sitios web | 140 | −18% | +367% | Parcial |
| programación web | 110 | +29% | −18% | No |
| agencia seo | 90 | 0% | +29% | Parcial |
| agencia de seo | 40 | −60% | +100% | Parcial |
| desarrollo de páginas web | 40 | +33% | +33% | Sí: H1 del servicio |
| crear página web con Wix | 40 | +33% | +33% | No |
| páginas web profesionales | 30 | +50% | +50% | No |
| seo en marketing digital | 30 | +75% | +250% | No |
| seo local | 30 | 0% | 0% | No |
| consultor seo / consultoría seo / especialista en seo | 20 c/u | +100% | 0% | No |

**En caída (aun así, siguen siendo las de mayor volumen)**

| Keyword | Búsq./mes | 3 meses | Interanual |
|---|---|---|---|
| diseño web | 1.000 | −28% | −28% |
| crear páginas web | 720 | −18% | −18% |
| desarrollo web / desarrollador web | 320 | −19% | −47% |
| diseño y desarrollo web | 320 | −64% | −56% |
| seo y sem | 210 | −33% | −56% |
| creación de páginas web | 110 | −22% | −59% |
| desarrollador full stack | 70 | −29% | −81% |
| posicionamiento seo | 50 | −20% | −20% |
| experto seo | 20 | −50% | −89% |

**Búsquedas de precio (≈10/mes cada una):** creación de página web precio, diseño página web precio, posicionamiento en google precio.

### 2.2 Estados Unidos, búsquedas en español

| Keyword | Prom. 12 meses | Ago–nov 2026 | 3 meses | Interanual | Cobertura actual |
|---|---|---|---|---|---|
| seo local | 8.100 | **9.900** | +50% | +22% | No |
| seo en marketing digital | 14.800 | **5.400** | −45% | −97% | No |
| seo sem | 1.300 | 880 | 0% | −55% | No |
| agencia seo | 4.400 | 720 | −87% | −89% | Parcial (blog Ecuador) |
| crear páginas web | 480 | 480 | −19% | −19% | Parcial |
| agencia de seo / agencias de seo | 880 | 390 | +179% | 0% | Parcial |
| diseño de páginas web | 260 | 320 | −33% | −56% | Sí, pero orientado a Ecuador |
| agencia de diseño web | 480 | 320 | −85% | −67% | No |
| crear página web para negocio | 90 | **260** | **+1.100%** | +336% | No |
| diseño web | 320 | 260 | −47% | −81% | No |
| consultor / consultoría / especialista en seo | 390 c/u | 170 c/u | −82% | −88% | No |
| desarrollo web / desarrollador web | 210 | 140 | −21% | −72% | Sí, orientado a Cuenca |
| agencia de desarrollo web / empresas de diseño web | 170 | 110 | — | — | No |
| diseño ux ui | 140 | 90 | −18% | −36% | No |
| desarrollador full stack / "qué es" | 90 / 70 | 70 / 70 | 0% | −50% / +40% | No |
| posicionamiento web / aplicaciones web | 70 | 70 | — | — | No |
| creación de páginas web | 50 | 50 | +133% | −50% | No |
| crear una página web para mi negocio | 50 | 50 | +25% | +25% | No |
| diseño web profesional | 50 | 50 | 0% | −93% | No |

**En caída fuerte en EE.UU.:** experto seo, empresas de seo, servicios seo, posicionamiento seo, agencia seo local.

### 2.3 Diferencias clave entre mercados

- En EE.UU. el volumen está en **SEO** (local y marketing digital). En Ecuador está en **diseño y desarrollo web**.
- "Consultor / especialista SEO" tiene unas 170 búsquedas al mes en EE.UU., frente a unas 20 en Ecuador.
- "Crear página web para negocio" es la tendencia más fuerte en EE.UU.
- Hoy todo el sitio está orientado a Cuenca y Ecuador. No hay nada pensado para negocios hispanos en EE.UU.

---

## 3. Estado actual del sitio (sitemap)

| URL | Title / H1 actual |
|---|---|
| `/` | T: "Desarrollador Web en Cuenca, Ecuador \| Software a medida" · H1: "Desarrollador de Software en Cuenca" (**desalineados**) |
| `/servicios` | T: "Servicios de Desarrollador de Software en Cuenca" · H1: "Servicios de Desarrollo Web y Posicionamiento SEO" |
| `/servicios/desarrollo-web-profesional` | T: "Diseño de Páginas Web en Ecuador \| Sitios Optimizados" · H1: "Desarrollo de Páginas Web que impulsan tu negocio" |
| `/servicios/posicionamiento-seo` | T: "Servicio de Posicionamiento SEO en Google" · H1: "Servicio de Posicionamiento SEO efectivo" |
| `/servicios/auditoria-tecnica` | T: "Auditoría Técnica SEO \| Diagnóstico y Solución Web" |
| `/blog/como-crear-pagina-web` | "¿Cómo crear una página web desde cero en 2026?" |
| `/blog/cuanto-cuesta-una-pagina-web-en-cuenca` | "Cuánto Cuesta una Página Web en Cuenca \| Precios 2026" |
| `/blog/servicios-posicionamiento-seo-ecuador` | "Servicios de Posicionamiento SEO en Ecuador" |
| `/blog/guia-completa-seo` | "Guía Completa de SEO para Desarrolladores Web" |
| `/blog/mejores-practicas-desarrollo-web` | "10 Mejores Prácticas para Desarrollo Web en 2026" |
| `/blog/elegir-agencia-marketing-ecuador` | Elegir agencia de marketing en Ecuador |

Otros artículos del blog: como-aparecer-en-chatgpt-y-otras-ia, como-elegir-palabras-clave-para-negocio, como-implementar-schema-org-astro, como-medir-visibilidad-ia-search-console, cuanto-tiempo-tarda-hacer-pagina-web, eeat-google-como-aplicarlo, typescript-por-que-usarlo.
Otras páginas: /proyectos, /sobre-mi, /contacto.

---

## 4. Tareas

### Fase 1: ajustes en páginas existentes (empezar aquí)

- [x] **1.1 Home (`/`)**
  - Keyword principal: **diseño web** (EC 1.000 · US 260). Secundarias: desarrollador web, desarrollo web, diseño y desarrollo web.
  - Alinear title y H1. Propuesta: Title "Diseño y Desarrollo Web en Cuenca, Ecuador | Sebastián Armijos" · H1 "Diseño y Desarrollo Web en Cuenca, Ecuador". Mantén la mención a software a medida en el subtítulo o en un H2.
  - Añade una línea o sección corta indicando que también se atiende a negocios hispanos en EE.UU., si Sebastián lo confirma (TODO).
- [x] **1.2 `/servicios/desarrollo-web-profesional`**
  - Principal: **diseño de páginas web** (EC 320 subiendo · US 320).
  - Añade H2 y FAQs con: diseño de sitios web, páginas web profesionales, diseño web profesional, desarrollo de páginas web, creación de páginas web.
  - Enlaza a `/blog/cuanto-cuesta-una-pagina-web-en-cuenca` y a la futura página de precios.
- [x] **1.3 `/servicios/posicionamiento-seo` → enfoque "Consultor SEO"**
  - Principal: **consultor SEO** (US 170 · EC 20 subiendo). Secundarias: consultoría SEO, especialista en SEO, experto SEO, posicionamiento SEO, posicionamiento web.
  - Nuevo title y H1 orientados a "Consultor SEO", válidos para Ecuador y EE.UU. (no limitar a Ecuador). **No cambies el slug.**
  - FAQs: qué hace un consultor SEO, diferencia con una agencia SEO y cuánto tarda en verse resultados.
- [x] **1.4 `/blog/como-crear-pagina-web`** (pendiente: enlazar desde la sección 6 al artículo 3.4 cuando exista)
  - Añade la intención **"crear página web para mi negocio"** (US 260, +1.100%; además "crear páginas web" EC 720 · US 480).
  - Nueva sección H2 "Cómo crear una página web para tu negocio", con un CTA a la landing de la tarea 2.3.
  - Sección breve "Wix vs. página web a medida", que luego enlazará al artículo de la fase 3.

### Fase 2: páginas nuevas

- [x] **2.1 Servicio de SEO local** (sugerido: `/servicios/seo-local`)
  - Principal: **SEO local** (US 9.900 subiendo · EC 30). Secundarias: Google Business Profile, posicionamiento en Google Maps, reseñas, agencia SEO local.
  - Una sección para negocios en Cuenca y Ecuador y otra para negocios hispanos en EE.UU.
  - Schema `Service` + `FAQPage`. Añádelo al listado de `/servicios`.
- [x] **2.2 Servicio de desarrollo de aplicaciones web / software a medida** (sugerido: `/servicios/desarrollo-aplicaciones-web`)
  - Principal: **desarrollo de aplicaciones web** (EC aplicaciones web 210; desarrollo de aplicaciones web +67%). Secundarias: software a medida, programación web, desarrollador full stack.
  - Menciona el stack real: Laravel, Next.js, Astro, MySQL. Añádelo a `/servicios` y enlázalo desde la home.
- [x] **2.3 Landing "Crear página web para tu negocio" para EE.UU.** (`/pagina-web-para-negocios-hispanos-usa`; pendiente de Sebastián: métodos de pago)
  - Principal: **crear página web para negocio** (US 260, +1.100%). Secundarias: crear una página web para mi negocio, diseño de páginas web, agencia de diseño web.
  - Enfoque: negocios hispanos en EE.UU., sitio bilingüe opcional y precios en USD (TODO: confirmar precios).
- [ ] **2.4 Página de precios** (sugerido: `/precios`)
  - Cubre: creación de página web precio, diseño página web precio, posicionamiento en Google precio.
  - Enlaza a `/blog/cuanto-cuesta-una-pagina-web-en-cuenca`. Rangos de precio: **TODO, confirmar con Sebastián**; no inventarlos.

### Fase 3: artículos nuevos del blog

| # | Título sugerido | Keyword principal | Volumen |
|---|---|---|---|
| - [x] 3.1 | SEO en marketing digital: qué papel cumple en tu estrategia (`/blog/seo-en-marketing-digital`) | seo en marketing digital | US 5.400 · EC 30 (+250%) |
| - [x] 3.2 | SEO vs SEM: diferencias y cuál le conviene a tu negocio (`/blog/seo-vs-sem`) | seo vs sem / diferencia entre seo y sem | "seo vs sem": US 1.600 (puede incluir búsquedas en inglés) · EC 20; "diferencia entre seo y sem": US 20 · EC 50 (dic 2025 – nov 2026) |
| - [x] 3.3 | Cómo registrar tu negocio en Google y aparecer en Maps (`/blog/como-aparecer-en-google-maps`) | registrar negocio en google / google mi negocio | "como registrar mi negocio en google": US 210 · EC 10; "google mi negocio": US 880 · EC 390; "cómo aparecer en google maps": US 40 · EC 10 (dic 2025 – nov 2026) |
| - [ ] 3.4 | Wix vs. página web a medida: ¿qué le conviene a tu negocio? | crear página web con Wix | EC 40 (+33%) · US 30 |
| - [ ] 3.5 | Cómo elegir una agencia de SEO o de diseño web | agencia de seo / agencia de diseño web | US 390 + 320 · EC 90 |
| - [ ] 3.6 | Diseño UX/UI: qué es y cómo afecta tus conversiones | diseño ux ui | EC 170 (+24%) · US 90 |
| - [ ] 3.7 | Programación web: tecnologías y por dónde empezar | programación web | EC 110 (+29%) |
| - [ ] 3.8 *(opcional)* | ¿Qué es un desarrollador full stack? | desarrollador full stack qué es | US 70 |

Requisitos de cada artículo: más de 1.200 palabras (salvo el 3.8), índice, FAQs al final, 3 o más enlaces internos (a los servicios correspondientes y a artículos relacionados), CTA a `/contacto` y schema `BlogPosting`.

### Datos pendientes de Sebastián

No se publican hasta confirmarlos. Se anotan aquí y no como comentarios HTML, porque esos comentarios quedan visibles en el código fuente de la página.

- [x] **Precios de SEO en USD** (28 dic 2026): ver "Decisiones".
- [ ] **Caso real con cifras** (tipo de negocio, ciudad, situación inicial, acciones y resultados con fechas): en `caseStudy` de `/servicios/posicionamiento-seo` (la sección se oculta mientras esté vacío) y en la sección "Casos de éxito" del mismo artículo.

---

## 5. Mapa de enlaces internos

- Home → 1.2, 1.3, 2.1, 2.2
- 1.2 Desarrollo web → 2.4 Precios, blog cuánto cuesta (Cuenca), 3.4 Wix vs a medida, 3.6 UX/UI
- 1.3 Consultor SEO → 2.1 SEO local, /servicios/auditoria-tecnica, 3.1, 3.2, 3.5
- 2.1 SEO local ↔ 3.3 Cómo aparecer en Google Maps
- Blog (posicionamiento SEO en Ecuador, aparecer en ChatGPT, crear página web y E-E-A-T) → 2.1 SEO local
- 2.3 Landing EE.UU. ↔ blog cómo crear página web, 2.4 Precios
- 2.2 Aplicaciones web ↔ 3.7 Programación web, 3.8 Full stack
- 3.5 Agencia SEO ↔ /blog/elegir-agencia-marketing-ecuador

---

## 6. Seguimiento (para Sebastián, no para Claude Code)

- Revisar en Search Console las impresiones de cada keyword objetivo 6–8 semanas después de publicar.
- Repetir la investigación cada trimestre usando el promedio de los últimos 3–4 meses.
- Para EE.UU.: en Search Console, filtrar el rendimiento por país "Estados Unidos"; en GA4, segmentar por país.

---

## 7. Estrategia para el mercado hispano de EE.UU.

**Principio:** un solo sitio, en español neutro, con páginas globales. Nada de duplicar páginas por país.

1. **Sin subcarpeta ni hreflang por ahora.** Ecuador y EE.UU. buscan en el mismo idioma. Duplicar páginas como `/us/...` con casi el mismo texto genera contenido duplicado y canibalización. El hreflang solo tiene sentido si más adelante se crea una versión en inglés (`/en/`) para clientes que no hablan español.
2. **Páginas globales que nombran ambos mercados.** El consultor SEO (1.3), el SEO local (2.1), las aplicaciones web (2.2) y la home mencionan "Ecuador y negocios hispanos en EE.UU." en el texto, en las FAQs y en el `areaServed` del schema (añadir `{"@type": "Country", "name": "United States"}`).
3. **Una sola landing de entrada para EE.UU. (2.3).** Es la página que recibe la intención "crear página web para mi negocio" y donde se juntan las señales de confianza para ese público.
4. **No crear páginas por ciudad de EE.UU.** (Miami, Houston, etc.) sin presencia real. Google las trata como doorway pages.
5. **No inventar presencia local.** La dirección del schema sigue siendo Cuenca. No se usa una dirección ni un teléfono de EE.UU. que no existan, y no se crea un Google Business Profile allá.
6. **Señales de confianza para EE.UU.** (todas TODO hasta que Sebastián las confirme):
   - Cotización y cobro en USD (Ecuador ya usa el dólar, y eso es un argumento a favor).
   - Zona horaria: Ecuador está en UTC−5, la misma hora del Este de EE.UU. en invierno y una hora de diferencia en verano.
   - Métodos de pago internacionales (TODO: cuáles se aceptan).
   - Reuniones por videollamada y WhatsApp; ofrecer sitios bilingües (español/inglés) como servicio.
7. **Donde de verdad se gana en EE.UU.:** con contenido informativo (3.3 Google Maps, 3.1 SEO en marketing digital, 3.2 SEO vs SEM). Una página de servicio de un consultor en Ecuador difícilmente posiciona para búsquedas locales de EE.UU., pero un buen artículo sí, y desde ahí se enlaza a la landing 2.3.
