import { test, expect, type Page } from "@playwright/test";
import { ghidFirmeDupaSlug } from "../../lib/ghiduri";
import { PAGINI_SERVICII } from "../../components/nou/servicii/pagini";

// Pagina unui ghid pentru firme (/nou/ghiduri/<slug>, ciornă), 3 variante cu ?v= (2026-12-17).
const G = ghidFirmeDupaSlug("exemplu-firme-pret")!;
const PRET = PAGINI_SERVICII.find((p) => p.slug === G.serviciu)!.pret;
const VARIANTE = ["a", "b", "c"] as const;

async function deschide(page: Page, v: string) {
  await page.goto(`/nou/ghiduri/${G.slug}?v=${v}`);
  await expect(page.locator(".gp")).toHaveAttribute("data-v", v);
  await expect(page.locator("#formular")).toHaveAttribute("data-hidratat", "true");
}

test.describe("/nou/ghiduri/[slug]", () => {
  for (const v of VARIANTE) {
    test(`varianta ${v}: titlul, răspunsul înainte de cuprins, cuprinsul duce la titluri, fără alunecare`, async ({ page }) => {
      await deschide(page, v);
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
  }

  test("un clic în cuprins duce la titlu", async ({ page }) => {
    await deschide(page, "a");
    const al2 = G.cuprins[1];
    const link = page.locator(`.gp-cuprins a[href="#${al2.id}"]`);
    if (!(await link.isVisible())) await page.locator(".gp-cuprins summary").click();
    await link.click();
    await expect(page.locator(`h2#${al2.id}`)).toBeInViewport();
  });

  test("prețul serviciului vine din pagina serviciului, iar formularul are serviciul ales", async ({ page }) => {
    await deschide(page, "a");
    await expect(page.getByText(PRET).first()).toBeVisible();
    await expect(page.locator(`a[href="/nou/servicii/${G.serviciu}"]`).first()).toBeVisible();
    await expect(page.locator("#formular").getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "true");
  });

  test("întrebările, datele structurate și fără indexare", async ({ page }) => {
    await deschide(page, "a");
    for (const i of G.intrebari) await expect(page.getByText(i.q)).toBeVisible();
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    const date = JSON.parse(ld!);
    expect(date[0]["@type"]).toBe("Article");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("ghid inexistent și adresa veche dau 404", async ({ page }) => {
    expect((await page.goto("/nou/ghiduri/nu-exista"))!.status()).toBe(404);
    expect((await page.goto(`/ghiduri/${G.slug}`))!.status()).toBe(404);
  });
});
