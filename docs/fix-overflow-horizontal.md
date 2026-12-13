# Corrección de desbordamiento horizontal

Fecha: 2026-10-28

## Estado actual

La corrección está subida a GitHub en la rama `fix/overflow-horizontal`, pero **todavía no está en producción**: `main` no se ha tocado.

| Elemento | Valor |
| --- | --- |
| Rama | `fix/overflow-horizontal` |
| Commit | `bcdb0d8` — fix: evitar desbordamiento horizontal en blog y páginas con animaciones |
| Archivos | `src/layouts/layout.astro`, `src/pages/blog/[slug].astro`, `src/styles/tailwind.css` |
| Pull request | No creado aún: https://github.com/sebastian8080/portfolio-astro/pull/new/fix/overflow-horizontal |
| Preview en Vercel | Sin confirmar: revisar en el panel de Vercel → Deployments |

## Problemas encontrados

Se midieron las 25 páginas del sitio a 375, 768 y 1280 px.

| Problema | Páginas afectadas | Causa |
| --- | --- | --- |
| Tablas que salen de la tarjeta del artículo | 5 artículos del blog (peor caso: Schema.org, 693 px en pantalla de 375 px) | La columna del artículo es un grid y por defecto se estira para que quepa todo su contenido |
| Scroll lateral de unos 24 px | Home, contacto, servicios, desarrollo web | Las animaciones GSAP de entrada lateral desplazan los elementos 40 px antes de revelarlos |
| Correo que no se parte | Políticas de privacidad, términos y condiciones | `contacto@sebasarmijos.dev` es una palabra larga sin puntos de corte |

## Cambios realizados

| Archivo | Cambio | Para qué |
| --- | --- | --- |
| `src/pages/blog/[slug].astro` | `min-w-0` en la columna del contenido y en la barra lateral | Que el contenido ancho no estire la columna |
| `src/styles/tailwind.css` | `.prose table { display: block; max-width: 100%; overflow-x: auto; }` | Tablas de artículos con scroll horizontal propio (también en artículos nuevos) |
| `src/styles/tailwind.css` | `.prose { overflow-wrap: break-word; }` | Partir URLs y correos largos |
| `src/layouts/layout.astro` | `overflow-x-clip` en `<main>` | Recortar lo que sobresale por los lados sin romper `position: sticky` |

## Verificación

- Medición con navegador sin interfaz (Edge + Playwright) sobre `astro dev`: después de los cambios, ninguna página tiene scroll horizontal a 375, 768 ni 1280 px.
- `npm run build` genera las 25 páginas sin errores; solo falla el paso final del adaptador de Vercel en Windows (ver Notas).

## Pasos pendientes para el deploy

- [x] En Vercel → Deployments, confirmar que existe el preview de `fix/overflow-horizontal` y que compiló bien
- [x] En el celular: artículos de E-E-A-T y Schema.org, las tablas deben tener scroll propio
- [x] En el celular: home y servicios, deslizar hacia los lados no debe mover la página
- [x] Fusionar `fix/overflow-horizontal` en `main` (fast-forward a `bcdb0d8`, subido el 2026-10-28)
- [ ] Comprobar sebasarmijos.dev en producción

## Notas

- **Error de build en Windows:** `npm run build` termina con `EPERM: operation not permitted, symlink` en el paso `astro:build:done` de `@astrojs/vercel`. Ya ocurría antes de estos cambios y no afecta al deploy, porque Vercel compila en Linux. Para que termine bien en local, activar el Modo de desarrollador de Windows (Configuración → Privacidad y seguridad → Para desarrolladores).
- **Tablas cortas en escritorio:** con `display: block`, una tabla corta (como el índice del artículo de E-E-A-T) ya no ocupa todo el ancho y se ve más compacta.
- **Alternativa descartada:** envolver cada tabla con un plugin rehype mantendría el ancho completo, pero en Astro 7 (procesador Markdown Sätteri) requiere instalar `@astrojs/markdown-remark`.
- **Servidor local:** `astro dev` arranca en segundo plano; se detiene con `npx astro dev stop` y su registro está en `.astro/dev.log`.
