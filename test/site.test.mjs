import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const base = (process.env.PAGES_BASE_PATH || "").replace(/\/$/, "");
const routes = { es: "", en: "en/", ca: "ca/" };

for (const [locale, route] of Object.entries(routes)) {
  test(`the ${locale} page works as a static site`, async () => {
    const page = await readFile(new URL(`../dist/${route}index.html`, import.meta.url), "utf8");

    assert.ok(page.includes(`<html lang="${locale}"`));
    assert.ok(page.includes(`href="${base}/favicon.svg"`));
    assert.ok(page.includes(`href="${base}/certificates/cs50-python.pdf"`));
    assert.ok(page.includes(`href="${base}/en/"`));
    assert.ok(page.includes(`href="${base}/ca/"`));
    assert.ok(page.includes('id="contact"'));
    assert.ok(page.includes('href="https://www.linkedin.com/in/'));
    assert.doesNotMatch(page, /<form\b|\/api\/contact|cf-turnstile/);
  });
}

test("the sitemap includes the current site's locale paths", async () => {
  const origin = process.env.PAGES_ORIGIN || "https://www.roypm.es";
  const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");

  for (const route of Object.values(routes)) {
    assert.ok(sitemap.includes(`<loc>${origin}${base}/${route}</loc>`));
  }
});
