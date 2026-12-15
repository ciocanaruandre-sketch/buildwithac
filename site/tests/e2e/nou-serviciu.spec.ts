import { test, expect, type Page } from "@playwright/test";

// Pagina de serviciu „Site de prezentare” (/nou/servicii/site-de-prezentare, ciornă, 3 variante cu ?v=).
const URL = "/nou/servicii/site-de-prezentare";
const card = (page: Page) => page.locator("#formular");

async function deschide(page: Page, url = URL) {
  await page.goto(url);
  await expect(card(page)).toHaveAttribute("data-hidratat", "true");
}

test.describe("/nou/servicii/site-de-prezentare", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test("formularul vine cu „Site” ales, iar alegerea omului câștigă", async ({ page }) => {
    await deschide(page);
    const site = card(page).getByRole("button", { name: "Site", exact: true });
    const auto = card(page).getByRole("button", { name: "Automatizări", exact: true });
    await expect(site).toHaveAttribute("aria-pressed", "true");
    await auto.click();
    await expect(auto).toHaveAttribute("aria-pressed", "true");
    await expect(site).toHaveAttribute("aria-pressed", "false");
  });

  test("varianta A: titlul, prețul, ce nu intră și conceptele", async ({ page }) => {
    await deschide(page);
    await expect(page.locator("[data-varianta=a]")).toBeVisible();
    await expect(page.locator("h1")).toContainText("Site de prezentare");
    await expect(page.getByText("de la 450 €").first()).toBeVisible();
    await expect(page.locator(".sv-nu").getByText("Ședințe foto")).toBeAttached();
    const concepte = page.locator(".sv-lucrare");
    await expect(concepte).toHaveCount(3);
    for (const c of await concepte.all()) await expect(c.getByText("Concept", { exact: true })).toBeAttached();
  });

  test("o variantă necunoscută (?v=x) arată varianta A", async ({ page }) => {
    await deschide(page, `${URL}?v=x`);
    await expect(page.locator("[data-varianta=a]")).toBeVisible();
  });

  test("întrebarea „Cât durează?” se deschide la clic", async ({ page }) => {
    await deschide(page);
    const q = page.locator("details", { hasText: "Cât durează?" });
    await q.locator("summary").click();
    await expect(q.getByText("2–3 săptămâni de la primirea materialelor")).toBeVisible();
  });

  test("bara cu prețul se ascunde când formularul e pe ecran", async ({ page }) => {
    await deschide(page);
    const bara = page.locator(".sv-bara");
    await expect(bara).toBeVisible();
    await card(page).scrollIntoViewIfNeeded();
    await expect(bara).toBeHidden();
  });

  test("varianta B: cele 4 cifre sus, ce primești și ce nu intră față în față", async ({ page }) => {
    await deschide(page, `${URL}?v=b`);
    const cifre = page.locator("[data-varianta=b] .sv-cifre").first();
    for (const c of ["450 €", "2–3 săptămâni", "5 pagini", "30 de zile"]) await expect(cifre.getByText(c, { exact: true })).toBeVisible();
    const fata = page.locator(".sv-fata");
    await expect(fata.locator(".sv-da")).toHaveCount(1);
    await expect(fata.locator(".sv-nu")).toHaveCount(1);
  });

  test("varianta C: cei 5 pași în ordine, iar „Ce primești” stă la „Predăm”", async ({ page }) => {
    await deschide(page, `${URL}?v=c`);
    const pasi = page.locator("ol.sv-linie > li");
    await expect(pasi).toHaveCount(5);
    const nume = await pasi.locator("h2").allTextContents();
    expect(nume.map((n) => n.trim())).toEqual(["Apelul", "Prima pagină", "O încerci", "Ajustăm", "Predăm"]);
    await expect(pasi.nth(4).locator(".sv-da")).toHaveCount(1);
  });

  test("pe /nou, rândul „Site de prezentare” duce la pagina lui", async ({ page }) => {
    await deschide(page, "/nou");
    await page.locator("#servicii .n-rand", { hasText: "Site de prezentare" }).click();
    await expect(page).toHaveURL(/\/nou\/servicii\/site-de-prezentare$/);
  });

  test("„Alte servicii”: clicul pe CRM alege CRM în formular, nu Site", async ({ page }) => {
    await deschide(page);
    await page.locator(".sv-alte .n-rand", { hasText: "CRM" }).click();
    await expect(card(page).getByRole("button", { name: "CRM", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(card(page).getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "false");
  });

  for (const v of ["a", "b", "c"]) {
    test(`varianta ${v} nu lățește pagina pe telefon`, async ({ page }) => {
      await deschide(page, `${URL}?v=${v}`);
      await expect(page.locator(`[data-varianta=${v}]`)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      // pagina taie ce iese (overflow-x: clip), deci verificăm și textele: niciunul nu trece de marginea ecranului
      const iese = await page.evaluate(() =>
        [...document.querySelectorAll(".sv p, .sv h1, .sv h2, .sv h3")].filter((e) => e.getBoundingClientRect().right > 391).length);
      expect(iese).toBe(0);
    });
  }
});
