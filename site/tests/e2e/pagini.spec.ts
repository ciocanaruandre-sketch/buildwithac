import { test, expect } from "@playwright/test";
import { SITE } from "../../lib/config";

test("confidențialitate: operatorul, e-mailul de contact și ANSPDCP", async ({ page }) => {
  const r = await page.goto("/confidentialitate");
  expect(r?.status()).toBe(200);
  const main = page.locator("main");
  await expect(main).toContainText(SITE.operatorDate.nume);
  await expect(main).toContainText(SITE.operatorDate.email);
  await expect(main).toContainText("ANSPDCP");
  await expect(main).toContainText("Kit");
  await expect(main).toContainText("Tally");
  await expect(main).toContainText("încă un an după ultimul proiect");
});

test("confidențialitate: apelurile la rece, temeiul și lista „Nu mai sunați”", async ({ page }) => {
  await page.goto("/confidentialitate");
  const main = page.locator("main");
  await expect(main).toContainText("Firmele pe care le sun eu");
  await expect(main).toContainText("Google Maps");
  await expect(main).toContainText("art. 6 alin. (1) lit. f");
  await expect(main).toContainText("art. 21 din GDPR");
  await expect(main).toContainText("Pe listă păstrez doar numărul");
});

test("confidențialitate: spune cât rămân abonările neconfirmate", async ({ page }) => {
  await page.goto("/confidentialitate");
  await expect(page.locator("main")).toContainText("Dacă nu confirmi abonarea în 30 de zile, îți șterg adresa");
});

test("un ghid inexistent dă 404 cu link spre toate ghidurile", async ({ page }) => {
  const r = await page.goto("/ghiduri/ceva-gresit");
  expect(r?.status()).toBe(404);
  await expect(page.locator("main").getByRole("link", { name: /Toate ghidurile/ })).toHaveAttribute("href", "/ghiduri");
});

test("lupa de pe 404 trimite la /ghiduri?q=…", async ({ page }) => {
  await page.goto("/nu-exista");
  await expect(page.locator("h1")).toHaveText("Pagina asta nu există.");
  const lupa = page.getByRole("searchbox");
  await lupa.fill("animatii");
  await lupa.press("Enter");
  await expect(page).toHaveURL(/\/ghiduri\?q=animatii$/);
  await expect(page.locator(".colaj .gc")).toHaveCount(1);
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
  await expect(main).toContainText("Cererile din formularul de contact le păstrez un an de la ultima ta cerere");
  await expect(main).toContainText("rămâne doar un istoric fără nume");
  await expect(main).toContainText("Din CRM se scot singure");
  await expect(main).toContainText("copie de siguranță a CRM-ului");
});

test("confidențialitate: rezumatul de sus pomenește formularul de contact", async ({ page }) => {
  await page.goto("/confidentialitate");
  const rezumat = page.locator("main p", { hasText: "Pe scurt" });
  await expect(rezumat).toContainText("formularul de contact");
  await expect(rezumat).not.toContainText("o singură dată personală");
});

test("confidențialitatea spune și de ghidurile plătite", async ({ page }) => {
  await page.goto("/confidentialitate");
  await expect(page.locator("main")).toContainText("ghidurile noi, gratuite sau plătite, și noutăți din AI");
});
