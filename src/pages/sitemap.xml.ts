import type { APIRoute } from "astro";
import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, locales } from "../i18n/ui";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://www.roypm.es");
  const pages = locales.map((locale) => ({
    locale,
    url: new URL(getRelativeLocaleUrl(locale), origin),
  }));
  const defaultUrl = new URL(getRelativeLocaleUrl(defaultLocale), origin);
  const entries = pages
    .map(
      ({ url }) => `  <url>
    <loc>${url}</loc>
${pages.map((alternate) => `    <xhtml:link rel="alternate" hreflang="${alternate.locale}" href="${alternate.url}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultUrl}" />
  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
