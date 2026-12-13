import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "static",
  adapter: vercel(),
  site: "https://sebasarmijos.dev",
  trailingSlash: "never",
  redirects: {
    "/servicios/optimizacion-seo": "/servicios/posicionamiento-seo",
  },
  integrations: [
    sitemap({
      // Páginas de utilidad que no deben indexarse (llevan noindex).
      filter: (page) => !/\/(gracias|404|proyectos)\/?$/.test(new URL(page).pathname),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
});
