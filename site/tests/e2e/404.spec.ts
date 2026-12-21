import { test, expect } from "@playwright/test";

test.describe("pagina 404", () => {
  for (const cale of ["/ceva-gresit", "/ceva/mai/adanc", "/ghiduri/ceva-gresit", "/servicii/ceva-gresit"]) {
    test(`${cale}: cod 404, cu drumuri de întors`, async ({ page }) => {
      const r = await page.goto(cale);
      expect(r?.status()).toBe(404);
      await expect(page.locator("h1:visible")).toHaveText("Pagina asta nu există.");
      await expect(page.locator("footer:visible")).toHaveCount(1);
      await expect(page.locator(".ne-lista a")).toHaveCount(4);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
