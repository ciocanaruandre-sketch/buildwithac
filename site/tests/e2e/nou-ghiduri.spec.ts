import { test, expect, type Page } from "@playwright/test";
import { ghiduriFirme, peCategorii } from "../../lib/ghiduri";

// Lista ghidurilor pentru firme (/nou/ghiduri, ciornă), varianta C „Filele” (aleasă de Andrei pe 2026-12-17).
const GRUPE = peCategorii(ghiduriFirme());

async function deschide(page: Page) {
  await page.goto("/nou/ghiduri");
  await expect(page.locator(".gl-file")).toBeVisible();
}

test.describe("/nou/ghiduri", () => {
  test("are ghiduri de exemplu pe care să se vadă categoriile", () => {
    expect(GRUPE.length).toBeGreaterThanOrEqual(2);
  });

  test("titlul, categoriile în ordine, link-urile, fără alunecare", async ({ page }) => {
    await deschide(page);
    await expect(page.locator("h1")).toHaveCount(1);
    const categorii = page.locator("[data-categorie]");
    await expect(categorii).toHaveCount(GRUPE.length);
    for (const [i, grupa] of GRUPE.entries()) {
      await expect(categorii.nth(i)).toHaveAttribute("data-categorie", grupa.categorie);
      for (const g of grupa.ghiduri) {
        await expect(categorii.nth(i).locator(`a[href="/nou/ghiduri/${g.slug}"]`)).toHaveCount(1);
      }
    }
    const lat = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(lat).toBeLessThanOrEqual(0);
  });

  test("fila unei categorii lasă doar ghidurile ei, „Toate” le aduce înapoi", async ({ page }) => {
    await deschide(page);
    const [prima, a2] = GRUPE;
    const toateLinkurile = page.locator('a[href^="/nou/ghiduri/"]');
    const total = GRUPE.reduce((n, g) => n + g.ghiduri.length, 0);
    await expect(toateLinkurile).toHaveCount(total);
    await page.getByRole("button", { name: a2.categorie, exact: true }).click();
    await expect(page.getByRole("button", { name: a2.categorie, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(toateLinkurile).toHaveCount(a2.ghiduri.length);
    await expect(page.locator(`a[href="/nou/ghiduri/${prima.ghiduri[0].slug}"]`)).toHaveCount(0);
    await page.getByRole("button", { name: "Toate", exact: true }).click();
    await expect(toateLinkurile).toHaveCount(total);
  });

  test("ciornă: fără indexare, cu formularul la final", async ({ page }) => {
    await deschide(page);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator("#formular")).toHaveCount(1);
  });

  test("lista veche /ghiduri nu arată ghidurile pentru firme", async ({ page }) => {
    await page.goto("/ghiduri");
    await expect(page.locator(".colaj")).toBeVisible();
    for (const g of ghiduriFirme()) await expect(page.getByText(g.titlu)).toHaveCount(0);
  });
});
