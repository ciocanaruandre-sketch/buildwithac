import { test, expect } from "@playwright/test";

test("sitemap-ul are paginile, serviciile și ghidurile", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const cale of ["/", "/ghiduri", "/ghiduri/cat-costa-un-site-de-prezentare", "/servicii/crm", "/confidentialitate"]) {
    expect(xml).toContain(`https://buildwithac.ro${cale === "/" ? "" : cale}<`);
  }
});

test("în afara producției, robots.txt blochează indexarea", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toMatch(/Disallow: \//);
});

test("în Google, prima pagină are titlul copertii, fără AI, iar logo-ul e la adrese stabile", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Site-ul firmei tale, gata în 2–3 săptămâni · buildwithac");
  const descriere = await page.locator('meta[name="description"]').getAttribute("content");
  expect(descriere).toContain("Demo gratuit");
  expect(descriere).not.toMatch(/\bAI\b/);
  for (const cale of ["/logo.png", "/favicon.ico"]) expect((await request.get(cale)).status()).toBe(200);
});

test("prima pagină se indexează, are adresa canonică și imaginea nouă de la distribuire", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://buildwithac.ro");
  const adresa = await page.locator('meta[property="og:image"]').getAttribute("content");
  const r = await request.get(new URL(adresa!).pathname + new URL(adresa!).search);
  expect([r.status(), r.headers()["content-type"]]).toEqual([200, "image/png"]);
});
