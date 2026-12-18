import { test, expect } from "@playwright/test";
import { SITE } from "../../lib/config";

// Subsolul site-ului nou (Subsol.tsx): aceleași informații pe toate fundalurile și pe toate felurile de pagini.
const { firma, telefon } = SITE;

test.describe("subsolul site-ului nou", () => {
  for (const v of ["visiniu", "inchis", "negru", "roz", "nisip"]) {
    test(`fundalul ${v}: datele firmei, contactul, SAL, fără alunecare`, async ({ page }) => {
      await page.goto(`/nou/servicii/mentenanta?fundal=${v}`);
      const s = page.locator(`footer.sb-${v}`);
      await expect(s).toHaveCount(1);
      for (const t of [firma.denumire, firma.cui, firma.regCom, firma.sediu]) await expect(s).toContainText(t);
      await expect(s.locator(`a[href="tel:${telefon.numar}"]`)).toHaveText(telefon.afisat);
      await expect(s.locator(`a[href="${telefon.whatsapp}"]`)).toBeVisible();
      await expect(s.locator(`a[href="mailto:${SITE.emailContact}"]`)).toBeVisible();
      await expect(s.locator('a[href^="/nou/servicii/"]')).toHaveCount(6);
      // Ordinul ANPC 449/2022, cu modificările din 2026: o singură pictogramă, zona de 250 × 50
      const sal = s.locator('a[href="https://reclamatiisal.anpc.ro"]');
      expect(await sal.evaluate((e) => [e.clientWidth, e.clientHeight])).toEqual([250, 50]);
      await expect(s.locator('a[href*="ec.europa.eu"]')).toHaveCount(0);
      const lat = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(lat).toBeLessThanOrEqual(0);
    });
  }

  test("e pe toate felurile de pagini, iar cel vechi nu apare", async ({ page }) => {
    for (const cale of ["/nou", "/nou/ghiduri", "/nou/ghiduri/de-ce-nu-apare-firma-pe-google", "/nou/servicii/crm"]) {
      await page.goto(cale);
      await expect(page.locator("footer:visible")).toHaveCount(1);
      await expect(page.locator("footer.n-subsol")).toContainText(firma.cui);
    }
  });

  test("„Setări cookie-uri” redeschide bannerul", async ({ page }) => {
    await page.goto("/nou/ghiduri");
    await expect(page.locator("#formular")).toHaveAttribute("data-hidratat", "true");
    await expect(page.locator(".cookie")).toHaveCount(0);
    await page.getByRole("button", { name: "Setări cookie-uri" }).click();
    await expect(page.locator(".cookie")).toBeVisible();
  });
});
