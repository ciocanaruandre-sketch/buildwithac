import { test, expect, type Page } from "@playwright/test";

// Pagina de serviciu „Site de prezentare” (/nou/servicii/site-de-prezentare, ciornă). Andrei a ales varianta A „Documentul” (2026-12-16).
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

  test("titlul, prețul, ce nu intră și conceptele", async ({ page }) => {
    await deschide(page);
    await expect(page.locator("h1")).toContainText("Site de prezentare");
    await expect(page.getByText("de la 450 €").first()).toBeVisible();
    await expect(page.locator(".sv-nu").getByText("Ședințe foto")).toBeAttached();
    const concepte = page.locator(".sv-lucrare");
    await expect(concepte).toHaveCount(3);
    for (const c of await concepte.all()) await expect(c.getByText("Concept", { exact: true })).toBeAttached();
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

  test("nu lățește pagina pe telefon", async ({ page }) => {
    await deschide(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    // pagina taie ce iese (overflow-x: clip), deci verificăm și textele: niciunul nu trece de marginea ecranului
    const iese = await page.evaluate(() =>
      [...document.querySelectorAll(".sv p, .sv h1, .sv h2, .sv h3")].filter((e) => e.getBoundingClientRect().right > 391).length);
    expect(iese).toBe(0);
  });

  test("nu mai există comutatorul de variante, iar ?v=b nu schimbă nimic", async ({ page }) => {
    await deschide(page, `${URL}?v=b`);
    await expect(page.getByRole("navigation", { name: "Variante" })).toHaveCount(0);
    await expect(page.locator(".sv-cifre").first()).toBeVisible();
    await expect(page.locator(".sv-b-foaie, .sv-linie")).toHaveCount(0);
  });
});
