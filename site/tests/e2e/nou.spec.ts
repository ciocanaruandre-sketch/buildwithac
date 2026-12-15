import { test, expect, type Page } from "@playwright/test";

// Homepage-ul nou (/nou, ciornă): formularul „analiză gratuită” și calculatorul (varianta B la ambele, aleasă 2026-12-16).
const card = (page: Page) => page.locator("#formular");
const trimite = (page: Page) => card(page).getByRole("button", { name: "Vreau analiza gratuită" });

/** Pagina e gata (hidratată) abia când cardul are data-hidratat: înainte, clicurile pe pastile se pierd. */
async function deschide(page: Page, url = "/nou") {
  await page.goto(url);
  await expect(card(page)).toHaveAttribute("data-hidratat", "true");
}

/** Interceptează /api/contact și ține minte ce s-a trimis. */
async function intercepteaza(page: Page, raspuns: { status: number; json?: object }) {
  const corpuri: Record<string, unknown>[] = [];
  await page.route("**/api/contact", async (r) => {
    corpuri.push(r.request().postDataJSON());
    await r.fulfill(raspuns);
  });
  return corpuri;
}

async function completeaza(page: Page) {
  await card(page).getByRole("button", { name: "Site", exact: true }).click();
  await card(page).getByLabel("Numele tău").fill("Maria Popescu");
  await card(page).getByLabel("Telefon").fill("0721 123 456");
}

test.describe("/nou: formularul analizei gratuite", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test("trimite cererea și mulțumește", async ({ page }) => {
    const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } });
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    await expect(card(page).getByText("Am primit.")).toBeVisible();
    await expect(card(page).getByText("Te sunăm într-o zi lucrătoare, la numărul lăsat.")).toBeVisible();
    expect(corpuri[0]).toMatchObject({ nume: "Maria Popescu", telefon: "0721 123 456", serviciu: "site", website: "" });
  });

  test("dacă trimiterea pică, dă un link care merge", async ({ page }) => {
    await intercepteaza(page, { status: 500, json: { stare: "eroare" } });
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    // mesajul trebuie să ducă undeva unde chiar ne poți scrie, nu înapoi la același card
    const link = card(page).getByRole("status").getByRole("link");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /^https:\/\//);
  });

  test("fără nume, nu trimite și spune ce lipsește", async ({ page }) => {
    const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } });
    await deschide(page);
    await card(page).getByRole("button", { name: "Site", exact: true }).click();
    await card(page).getByLabel("Telefon").fill("0721 123 456");
    await trimite(page).click();
    await expect(card(page).getByText("Scrie-ne cum te cheamă.")).toBeVisible();
    expect(corpuri).toHaveLength(0);
  });

  test("are cele 3 promisiuni alese de Andrei (2026-12-16)", async ({ page }) => {
    await deschide(page);
    const prom = card(page).locator(".fo-prom li");
    await expect(prom).toHaveText(["Știi prețul înainte să începem", "Demo gratuit, înainte să plătești ceva", "Te sunăm într-o zi lucrătoare"]);
  });

  test("câmpul-capcană pentru roboți nu se vede", async ({ page }) => {
    await deschide(page);
    await expect(card(page).locator('input[name="website"]')).not.toBeInViewport();
  });

  test("nu mai există comutatorul de variante", async ({ page }) => {
    await deschide(page);
    await expect(page.getByRole("group", { name: "Formular" })).toHaveCount(0);
  });
});

test.describe("/nou: calculatorul", () => {
  const calc = (page: Page) => page.locator("#calculator");
  const buton = (page: Page) => calc(page).getByRole("link", { name: "Cere analiza gratuită" });

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test("suma se schimbă când muți un cursor", async ({ page }) => {
    await deschide(page);
    // la start (3 cereri, 2 programări, 150 lei): 190 + 320 = 510 lei; cu 5 cereri: 320 + 320 = 640 lei
    await expect(calc(page).locator("output")).toContainText("510");
    await calc(page).getByLabel("Cereri pe săptămână la care răspunzi târziu sau deloc").fill("5");
    await expect(calc(page).locator("output")).toContainText("640");
  });

  test("cu toate cursoarele la capăt ajunge la 10.610 lei și încape pe telefon", async ({ page }) => {
    await deschide(page);
    for (const [eticheta, max] of [
      ["Cereri pe săptămână la care răspunzi târziu sau deloc", "10"],
      ["Programări pe săptămână la care nu vine nimeni", "10"],
      ["Cât aduce un client", "700"],
    ]) await calc(page).getByLabel(eticheta).fill(max);
    await expect(calc(page).locator("output")).toContainText("+10.610 lei");
    const lat = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(lat).toBe(0);
  });

  test("arată presupunerile, nu doar suma", async ({ page }) => {
    await deschide(page);
    await expect(calc(page)).toContainText("1 din 10 cereri");
    await expect(calc(page)).toContainText("1 din 4");
  });

  test("butonul duce cifrele în formular și alege Automatizări", async ({ page }) => {
    await deschide(page);
    await buton(page).click();
    await expect(card(page).getByRole("button", { name: "Automatizări", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(card(page).getByLabel("Descriere")).toHaveValue(/^Din calculator: /);
  });

  test("textul scris de om în Descriere nu se suprascrie", async ({ page }) => {
    await deschide(page);
    await card(page).getByLabel("Descriere").fill("Am o clinică.");
    await buton(page).click();
    await expect(card(page).getByLabel("Descriere")).toHaveValue("Am o clinică.");
  });
});
