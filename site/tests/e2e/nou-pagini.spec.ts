import { test, expect } from "@playwright/test";
import { SITE } from "../../lib/config";

// Confidențialitatea și 404-ul în stilul nou (/nou, ciornă).
test.describe("/nou/confidentialitate", () => {
  test("același text ca pagina de acum, cu cuprins și fără alunecare", async ({ page }) => {
    const paragrafe = () => page.locator("main").locator("h2, article li, article p:not(.upd)").allInnerTexts();
    const curat = (x: string[]) => x.map((s) => s.replace(/\s+/g, " ").trim()).filter((s) => !s.startsWith("Pe scurt"));
    await page.goto("/confidentialitate");
    const vechi = curat(await paragrafe());
    expect(vechi.length).toBeGreaterThan(40);

    await page.goto("/nou/confidentialitate");
    expect(curat(await paragrafe())).toEqual(vechi);
    await expect(page.locator(".gp-text")).toContainText(SITE.firma.cui);
    const ancore = await page.locator(".gp-cuprins a").evaluateAll((a) => a.map((x) => x.getAttribute("href")!));
    expect(ancore).toHaveLength(11);
    for (const a of ancore) await expect(page.locator(a)).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });

  test("subsolul și formularul duc la ea, iar „Analiză gratuită” la formularul de pe prima pagină", async ({ page }) => {
    await page.goto("/nou/ghiduri");
    await expect(page.locator("footer a[href='/nou/confidentialitate']")).toHaveCount(1);
    await expect(page.locator("#formular a[href='/nou/confidentialitate']")).toHaveCount(1);
    await page.goto("/nou/confidentialitate");
    await page.getByRole("link", { name: "Analiză gratuită" }).first().click();
    await expect(page).toHaveURL(/\/nou#formular$/);
  });
});

test.describe("404 pe site-ul nou", () => {
  for (const cale of ["/nou/ceva-gresit", "/nou/ceva/mai/adanc", "/nou/ghiduri/ceva-gresit", "/nou/servicii/ceva-gresit"]) {
    test(`${cale}: cod 404, pagina nouă, cu drumuri de întors`, async ({ page }) => {
      const r = await page.goto(cale);
      expect(r?.status()).toBe(404);
      await expect(page.locator("h1:visible")).toHaveText("Pagina asta nu există.");
      await expect(page.locator("footer:visible")).toHaveCount(1);
      await expect(page.locator(".ne-lista a")).toHaveCount(4);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
