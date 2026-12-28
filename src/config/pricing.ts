// src/config/pricing.ts
// Fuente única de los precios de SEO para Ecuador (USD, sin IVA). Las páginas los leen
// de aquí. Los archivos Markdown y public/llms.txt no pueden importarlos: si
// cambian, actualiza también /blog/servicios-posicionamiento-seo-ecuador y
// public/llms.txt.

export const SEO_PRICING = {
  /** Auditoría inicial, pago único. */
  audit: "$150",
  /** Plan Básico, por mes. */
  basicMonthly: "$250",
  /** Permanencia mínima del Plan Básico, en meses. */
  minMonths: 3,
  /** Aclaración que acompaña a cada precio. */
  taxNote: "+ IVA",
} as const;
