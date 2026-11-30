import { test, expect, type Page } from "@playwright/test";

// aici bannerul pornește de la zero (celelalte teste îl au deja închis, din tests/acord-global.ts)
test.use({ storageState: { cookies: [], origins: [] } });

const TAG = "clarity.ms/tag/zlur3pmapw";
let cereri: string[] = [];

// nimic nu ajunge la Clarity: cererile spre orice adresă clarity.ms (și www.) sunt notate și primesc un script gol
test.beforeEach(async ({ page }) => {
  cereri = [];
  // iconița „N” a serverului de dev (doar local) stă peste „Refuz” pe telefon
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const s = document.createElement("style");
      s.textContent = "nextjs-portal{display:none!important}";
      document.head.appendChild(s);
    });
  });
  await page.route(/clarity\.ms/, (r) => {
    cereri.push(r.request().url());
    return r.fulfill({ contentType: "text/javascript", body: "" });
  });
});

const banner = (page: Page) => page.locator("section.cookie");
const buton = (page: Page, nume: "Refuz" | "Accept") => banner(page).getByRole("button", { name: nume, exact: true });
const linisteClarity = async (page: Page) => { await page.waitForTimeout(800); expect(cereri).toEqual([]); };

test("la prima vizită apare bannerul și nu se cere nimic de la Clarity", async ({ page }) => {
  await page.goto("/");
  await expect(banner(page).getByRole("heading", { name: "Cookie-uri" })).toBeVisible();
  await expect(banner(page)).toContainText("Folosesc cookie-uri Microsoft Clarity pentru a vedea cum este folosit site-ul și pentru a-l îmbunătăți.");
  await expect(banner(page).getByRole("link", { name: "Detalii" })).toHaveAttribute("href", "/confidentialitate#cookie-uri");
  await expect(buton(page, "Refuz")).toBeVisible();
  await expect(buton(page, "Accept")).toBeVisible();
  await linisteClarity(page);
});

test("tot textul paginii e ascuns în înregistrările Clarity, oricum ar fi setat contul", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-clarity-mask", "True");
});

test("Refuz: bannerul dispare, nu revine la reîncărcare, Clarity nu se încarcă", async ({ page }) => {
  await page.goto("/");
  await buton(page, "Refuz").click();
  await expect(banner(page)).toHaveCount(0);
  await page.reload();
  await page.waitForTimeout(500);
  await expect(banner(page)).toHaveCount(0);
  await linisteClarity(page);
});

test("Accept: Clarity se încarcă, și pe pagina următoare", async ({ page }) => {
  await page.goto("/");
  await buton(page, "Accept").click();
  await expect(banner(page)).toHaveCount(0);
  await expect.poll(() => cereri.filter((u) => u.includes(TAG)).length).toBe(1);
  cereri = [];
  await page.goto("/ghiduri");
  await expect.poll(() => cereri.some((u) => u.includes(TAG))).toBe(true);
  await expect(banner(page)).toHaveCount(0);
});

test("Setări cookie-uri redeschide bannerul; Refuz după Accept oprește Clarity", async ({ page }) => {
  await page.goto("/");
  await buton(page, "Accept").click();
  await expect.poll(() => cereri.some((u) => u.includes(TAG))).toBe(true);
  await page.locator("footer").getByRole("button", { name: "Setări cookie-uri" }).click();
  await expect(banner(page)).toBeVisible();
  cereri = [];
  await Promise.all([page.waitForEvent("load"), buton(page, "Refuz").click()]);
  await expect(banner(page)).toHaveCount(0);
  await linisteClarity(page);
  expect(await page.evaluate(() => document.cookie)).not.toMatch(/_cl(ck|sk)=/);
});

test("Detalii duce la secțiunea Cookie-uri din confidențialitate", async ({ page }) => {
  await page.goto("/");
  await banner(page).getByRole("link", { name: "Detalii" }).click();
  await expect(page).toHaveURL(/\/confidentialitate#cookie-uri$/);
  await expect(page.locator("main.legal h2#cookie-uri")).toHaveText("Cookie-uri");
  await expect(page.locator("main.legal")).toContainText("Clarity");
  // site-ul poate șterge doar cookie-urile lui; pe cele ale Microsoft nu (pagina nu promite mai mult)
  await expect(page.locator("main.legal")).toContainText("pe cele ale Microsoft le ștergi din setările browserului");
  // duratele măsurate live pe buildwithac.ro (2026-11-30): _clck 365 de zile, _clsk o zi
  await expect(page.locator("main.legal")).toContainText("_clck, care te recunoaște la vizita următoare (un an)");
  await expect(page.locator("main.legal")).toContainText("_clsk, care leagă paginile aceleiași vizite (o zi)");
});

test("pe telefon bannerul nu lățește pagina, iar după alegere butoanele copertei se pot apăsa", async ({ page }, info) => {
  test.skip(info.project.name !== "mobil", "doar pe telefon");
  await page.goto("/");
  await expect(banner(page)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await buton(page, "Refuz").click();
  await page.getByRole("link", { name: "Analiză gratuită" }).first().click({ trial: true });
});

test("cu localStorage blocat, Refuz după Accept oprește tot Clarity", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("privat"); }; });
  await page.goto("/");
  await buton(page, "Accept").click();
  await expect.poll(() => cereri.some((u) => u.includes(TAG))).toBe(true);
  await page.locator("footer").getByRole("button", { name: "Setări cookie-uri" }).click();
  cereri = [];
  await Promise.all([page.waitForEvent("load"), buton(page, "Refuz").click()]);
  await linisteClarity(page);
});

test("cu localStorage blocat, bannerul se închide la click", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("privat"); }; });
  await page.goto("/");
  await buton(page, "Refuz").click();
  await expect(banner(page)).toHaveCount(0);
  await linisteClarity(page);
});
