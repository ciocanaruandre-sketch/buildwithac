import { test, expect, type Page } from "@playwright/test";
import { SITE } from "../../lib/config";
import { ghidFirmeDupaSlug } from "../../lib/ghiduri";
import { PAGINI_SERVICII } from "../../components/nou/servicii/pagini";

// Pagina unui ghid pentru firme (/ghiduri/<slug>), varianta B „Cuprinsul lateral” (aleasă de Andrei pe 2026-12-17).
const G = ghidFirmeDupaSlug("cat-costa-un-site-de-prezentare")!;
const PRET = PAGINI_SERVICII.find((p) => p.slug === G.serviciu)!.pret;

async function deschide(page: Page) {
  await page.goto(`/ghiduri/${G.slug}`);
  await expect(page.locator("#formular")).toHaveAttribute("data-hidratat", "true");
}

test.describe("/ghiduri/[slug]", () => {
  test("titlul, răspunsul înainte de cuprins, cuprinsul duce la titluri, fără alunecare", async ({ page }) => {
    await deschide(page);
    await expect(page.locator("h1")).toHaveText(G.titlu);
    const raspuns = page.locator(".gp-raspuns");
    const cuprins = page.locator(".gp-cuprins");
    await expect(raspuns).toContainText(G.raspuns);
    const [yR, yC] = await Promise.all([raspuns, cuprins].map((l) => l.evaluate((e) => e.getBoundingClientRect().top + scrollY)));
    expect(yR).toBeLessThan(yC);
    const linkuri = cuprins.locator("a");
    await expect(linkuri).toHaveCount(G.cuprins.length);
    for (const [i, t] of G.cuprins.entries()) {
      await expect(linkuri.nth(i)).toHaveAttribute("href", `#${t.id}`);
      await expect(page.locator(`h2#${t.id}`)).toHaveCount(1);
    }
    const lat = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(lat).toBeLessThanOrEqual(0);
  });

  test("un clic în cuprins duce la titlu", async ({ page }) => {
    await deschide(page);
    const al2 = G.cuprins[1];
    const link = page.locator(`.gp-cuprins a[href="#${al2.id}"]`);
    await link.click();
    await expect(page.locator(`h2#${al2.id}`)).toBeInViewport();
  });

  test("prețul serviciului vine din pagina serviciului, iar formularul are serviciul ales", async ({ page }) => {
    await deschide(page);
    await expect(page.locator(".gp-serviciu-final").getByText(PRET)).toBeVisible();
    await expect(page.locator(`.gp-serviciu-final a[href="/servicii/${G.serviciu}"]`)).toBeVisible();
    await expect(page.locator("#formular").getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "true");
  });

  test("întrebările, datele structurate, adresa canonică și imaginea de la distribuire", async ({ page, request }) => {
    await deschide(page);
    for (const i of G.intrebari) await expect(page.getByText(i.q)).toBeVisible();
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    const date = JSON.parse(ld!);
    expect(date[0]["@type"]).toBe("Article");
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE.url}/ghiduri/${G.slug}`);
    const imagine = page.locator('meta[property="og:image"]');
    await expect(imagine).toHaveCount(1);
    await expect(imagine).toHaveAttribute("content", new RegExp(`/ghiduri/${G.slug}/imagine$`));
    const r = await request.get(`/ghiduri/${G.slug}/imagine`);
    expect([r.status(), r.headers()["content-type"]]).toEqual([200, "image/png"]);
  });

  test("ghid inexistent dă 404", async ({ page }) => {
    expect((await page.goto("/ghiduri/nu-exista"))!.status()).toBe(404);
  });
});
