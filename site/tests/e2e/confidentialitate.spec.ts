import { test, expect } from "@playwright/test";
import { SITE } from "../../lib/config";

test("confidențialitate: operatorul, e-mailul de contact și ANSPDCP", async ({ page }) => {
  const r = await page.goto("/confidentialitate");
  expect(r?.status()).toBe(200);
  const main = page.locator("main");
  await expect(main).toContainText(SITE.firma.denumire);
  await expect(main).toContainText(SITE.emailContact);
  await expect(main).toContainText("ANSPDCP");
  await expect(main).not.toContainText(/Kit|newsletter|abon/i);
  await expect(main).toContainText("Tally");
  await expect(main).toContainText("încă un an după ultimul proiect");
});

test("confidențialitate: apelurile la rece, temeiul și lista „Nu mai sunați”", async ({ page }) => {
  await page.goto("/confidentialitate");
  const main = page.locator("main");
  await expect(main).toContainText("Firmele pe care le sunăm noi");
  await expect(main).toContainText("Google Maps");
  await expect(main).toContainText("art. 6 alin. (1) lit. f");
  await expect(main).toContainText("art. 21 din GDPR");
  await expect(main).toContainText("Pe listă păstrăm doar numărul");
});

test("confidențialitate: formularul de contact, Resend, iCloud și cele 90 de zile", async ({ page }) => {
  await page.goto("/confidentialitate");
  const main = page.locator("main");
  await expect(main).toContainText("formularul de contact");
  await expect(main).toContainText("Resend");
  await expect(main).toContainText("iCloud");
  await expect(main).toContainText("90 de zile");
});

test("confidențialitate: CRM-ul, Supabase în UE și cererile fără nume după un an", async ({ page }) => {
  await page.goto("/confidentialitate");
  const main = page.locator("main");
  await expect(main).toContainText("Supabase");
  await expect(main).toContainText("Irlanda");
  await expect(main).toContainText("Cererile din formularul de contact le păstrăm un an de la ultima ta cerere");
  await expect(main).toContainText("rămâne doar un istoric fără nume");
  await expect(main).toContainText("Din CRM se scot singure");
  await expect(main).toContainText("copie de siguranță a CRM-ului");
});

test("confidențialitate: contactul prin WhatsApp, cine vede datele și cât le păstrăm", async ({ page }) => {
  await page.goto("/confidentialitate");
  const main = page.locator("main");
  await expect(main).toContainText("Când ne suni sau ne scrii pe WhatsApp");
  await expect(main).toContainText("WhatsApp Ireland Limited");
  await expect(main).toContainText("Conversațiile de pe WhatsApp le păstrăm cât avem nevoie de ele");
});

test("confidențialitate: rezumatul de sus pomenește formularul de contact", async ({ page }) => {
  await page.goto("/confidentialitate");
  await expect(page.locator(".gp-raspuns")).toContainText("formularul de contact");
});

test("confidențialitate: cuprinsul duce la titluri, fără alunecare", async ({ page }) => {
  await page.goto("/confidentialitate");
  const ancore = await page.locator(".gp-cuprins a").evaluateAll((a) => a.map((x) => x.getAttribute("href")!));
  expect(ancore).toHaveLength(10);
  for (const a of ancore) await expect(page.locator(a)).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("subsolul și formularul duc la ea, iar „Analiză gratuită” la formularul de pe prima pagină", async ({ page }) => {
  await page.goto("/ghiduri");
  await expect(page.locator("footer a[href='/confidentialitate']")).toHaveCount(1);
  await expect(page.locator("#formular a[href='/confidentialitate']")).toHaveCount(1);
  await page.goto("/confidentialitate");
  await page.getByRole("link", { name: "Analiză gratuită" }).first().click();
  await expect(page).toHaveURL(/\/#formular$/);
});
