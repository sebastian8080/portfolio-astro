// scripts/check-seo.mjs
// Revisa el HTML generado por `astro build` y reporta problemas de SEO on-page.
// Uso: npm run build && npm run check:seo
//
// Errores (salida con código 1): falta title o meta description, número de
// H1 distinto de 1, falta canonical o JSON-LD inválido.
// Avisos: title > 60 caracteres o description > 155.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

// Con el adaptador de Vercel el HTML estático queda en dist/client.
const root = ["dist/client", "dist"].find(
  (dir) => existsSync(dir) && statSync(dir).isDirectory(),
);
if (!root) {
  console.error("No existe dist/. Ejecuta primero `npm run build`.");
  process.exit(1);
}

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });

const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();

const meta = (html, name) => {
  const tag = html.match(
    new RegExp(`<meta[^>]+name="${name}"[^>]*>`, "i"),
  )?.[0];
  const content = tag?.match(/content="([^"]*)"/i)?.[1];
  return content === undefined ? undefined : decode(content);
};

let errors = 0;
let warnings = 0;

for (const file of htmlFiles(root).sort()) {
  const html = readFileSync(file, "utf8");
  const page = "/" + relative(root, file).replace(/\\/g, "/");

  // Las redirecciones generadas por Astro no son páginas reales.
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) continue;

  const issues = [];
  const error = (msg) => (issues.push(`  ✖ ${msg}`), errors++);
  const warn = (msg) => (issues.push(`  ⚠ ${msg}`), warnings++);

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  if (!title) error("sin <title>");
  else if (title.length > TITLE_MAX)
    warn(`title de ${title.length} caracteres (máx. ${TITLE_MAX}): "${title}"`);

  const description = meta(html, "description");
  if (!description) error("sin meta description");
  else if (description.length > DESCRIPTION_MAX)
    warn(`description de ${description.length} caracteres (máx. ${DESCRIPTION_MAX})`);

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) error(`${h1Count} etiquetas <h1> (debe haber 1)`);

  if (!/<link[^>]+rel="canonical"/i.test(html)) error("sin canonical");

  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
  )) {
    try {
      JSON.parse(json);
    } catch {
      error("JSON-LD inválido");
    }
  }

  if (issues.length) console.log(`${page}\n${issues.join("\n")}`);
}

console.log(
  `\n${errors} error(es), ${warnings} aviso(s) en ${root}/.`,
);
process.exit(errors > 0 ? 1 : 0);
