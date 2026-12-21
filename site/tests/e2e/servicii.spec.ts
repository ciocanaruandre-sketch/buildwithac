import { test, expect, type Page } from "@playwright/test";
import { SITE } from "../../lib/config";

// Paginile de serviciu (/servicii/<slug>). Andrei a ales varianta A „Documentul” (2026-12-16); „Site de prezentare” e prima.
const URL = "/servicii/site-de-prezentare";
const card = (page: Page) => page.locator("#formular");

async function deschide(page: Page, url = URL) {
  await page.goto(url);
  await expect(card(page)).toHaveAttribute("data-hidratat", "true");
}

test.describe("/servicii/site-de-prezentare", () => {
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

  test("pe prima pagină, rândul „Site de prezentare” duce la pagina lui", async ({ page }) => {
    await deschide(page, "/");
    await page.locator("#servicii .n-rand", { hasText: "Site de prezentare" }).click();
    await expect(page).toHaveURL(/\/servicii\/site-de-prezentare$/);
  });

  test("„Alte servicii”: rândul CRM duce la pagina CRM, cu CRM ales în formular", async ({ page }) => {
    await deschide(page);
    await page.locator(".sv-alte .n-rand", { hasText: "CRM" }).click();
    await expect(page).toHaveURL(/\/servicii\/crm$/);
    await expect(card(page)).toHaveAttribute("data-hidratat", "true");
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

// Celelalte 5 pagini: titlul, prețul, pastila din formular.
const CELELALTE = [
  { slug: "landing-page", nume: "Landing page", pret: "de la 300 €", pastila: "Site" },
  { slug: "mentenanta", nume: "Mentenanță", pret: "de la 40 € / lună", pastila: "Site" },
  { slug: "automatizari", nume: "Automatizări", pret: "de la 100 € / lună", pastila: "Automatizări" },
  { slug: "asistent-ai", nume: "Asistent AI / Recepționer", pret: "de la 400 €", pastila: "Automatizări" },
  { slug: "crm", nume: "CRM", pret: "de la 500 €", pastila: "CRM" },
] as const;

test.describe("celelalte pagini de serviciu", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  for (const s of CELELALTE) {
    test(`${s.nume}: titlul, prețul, pastila și lățimea`, async ({ page }) => {
      await deschide(page, `/servicii/${s.slug}`);
      await expect(page.locator("h1")).toContainText(s.nume);
      await expect(page.locator(".sv-bara")).toContainText(s.pret);
      await expect(card(page).getByRole("button", { name: s.pastila, exact: true })).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".sv-alte .n-rand")).toHaveCount(5);
      await expect(page.locator(".sv-alte .n-rand", { hasText: s.nume })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      // se indexează, cu adresa ei
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE.url}/servicii/${s.slug}`);
      await expect(page.locator("body")).not.toContainText(/de hotărât|ciornă/i);
    });
  }

  test("doar Automatizări are calculatorul", async ({ page }) => {
    await deschide(page, "/servicii/automatizari");
    await expect(page.locator(".cl-buton")).toHaveCount(1);
    await deschide(page, "/servicii/crm");
    await expect(page.locator(".cl-buton")).toHaveCount(0);
  });

  test("Asistent AI are simularea, care pornește când ajunge pe ecran", async ({ page }) => {
    await deschide(page, "/servicii/asistent-ai");
    const sim = page.locator(".sv-sim");
    await sim.scrollIntoViewIfNeeded();
    await expect(sim.getByText("Simulare, date fictive")).toBeVisible();
    await expect(sim.getByText("Cât costă un detartraj?")).toBeVisible();
  });

  test("demo-ul gratuit apare în formular doar la site", async ({ page }) => {
    const demo = () => card(page).getByText("Demo gratuit, înainte să plătești ceva");
    await deschide(page, "/servicii/automatizari");
    await expect(demo()).toHaveCount(0);
    await card(page).getByRole("button", { name: "Site", exact: true }).click();
    await expect(demo()).toHaveCount(1);
    await deschide(page, "/servicii/crm");
    await expect(demo()).toHaveCount(0);
  });

  test("meniul de pe telefon: foaia cu toate serviciile, cel deschis marcat, se închide cu Esc", async ({ page }) => {
    await deschide(page, "/servicii/crm");
    await page.getByRole("button", { name: "Deschide meniul" }).click();
    const foaie = page.getByRole("dialog", { name: "Meniu" });
    await expect(foaie.locator(".an-grupa a")).toHaveCount(6);
    await expect(foaie.locator('a[aria-current="page"]')).toContainText("CRM");
    await page.keyboard.press("Escape");
    await expect(foaie).toHaveCount(0);
  });

  test("un serviciu care nu există dă 404", async ({ page }) => {
    const r = await page.goto("/servicii/nu-exista");
    expect(r?.status()).toBe(404);
  });

  test("pe prima pagină, fiecare rând de serviciu duce la pagina lui", async ({ page }) => {
    await deschide(page, "/");
    const randuri = page.locator("#servicii .n-rand");
    await expect(randuri).toHaveCount(6);
    for (const s of CELELALTE) await expect(page.locator(`#servicii a.n-rand[href="/servicii/${s.slug}"]`)).toHaveCount(1);
  });
});
