import { test, expect, type Page } from "@playwright/test";

// Homepage-ul: formularul „analiză gratuită” și calculatorul (varianta B la ambele, aleasă 2026-12-16).
const card = (page: Page) => page.locator("#formular");
const trimite = (page: Page) => card(page).getByRole("button", { name: "Vreau analiza gratuită" });

/** Pagina e gata (hidratată) abia când cardul are data-hidratat: înainte, clicurile pe pastile se pierd. */
async function deschide(page: Page, url = "/") {
  await page.goto(url);
  await expect(card(page)).toHaveAttribute("data-hidratat", "true");
}

/** Interceptează /api/contact și ține minte ce s-a trimis. */
async function intercepteaza(page: Page, raspuns: { status: number; json?: object; body?: string; contentType?: string }, intarziere = 0) {
  const corpuri: Record<string, unknown>[] = [];
  await page.route("**/api/contact", async (r) => {
    corpuri.push(r.request().postDataJSON());
    if (intarziere) await new Promise((g) => setTimeout(g, intarziere));
    await r.fulfill(raspuns);
  });
  return corpuri;
}

async function completeaza(page: Page) {
  await card(page).getByRole("button", { name: "Site", exact: true }).click();
  await card(page).getByLabel("Numele tău").fill("Maria Popescu");
  await card(page).getByLabel("Telefon").fill("0721 123 456");
}

test.describe("formularul analizei gratuite", () => {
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

  test("linkul unei reclame aduce la formular, cu serviciul ales", async ({ page }) => {
    await deschide(page, "/?serviciu=automatizari&utm_source=ig&utm_medium=reclama#formular");
    await expect(card(page).getByRole("button", { name: "Automatizări", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(card(page).getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "false");
    await expect(card(page).getByRole("heading", { name: /Nu știi de unde să începi/ })).toBeInViewport();
  });

  test("parametrii lipiți de platformă după #formular: tot ajunge la formular și ține minte reclama", async ({ page }) => {
    await deschide(page, "/?serviciu=site#formular&utm_source=ig&utm_medium=reclama&utm_campaign=Cafenele&utm_content=Clip");
    await expect(card(page).getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(card(page).getByRole("heading", { name: /Nu știi de unde să începi/ })).toBeInViewport();
    const tinut = await page.evaluate(() => sessionStorage.getItem("bwac_utm"));
    expect(JSON.parse(tinut ?? "{}")).toEqual({ utm_source: "ig", utm_medium: "reclama", utm_campaign: "Cafenele", utm_content: "Clip" });
  });

  test("gol, arată greșelile și pune focusul pe primul câmp greșit", async ({ page }) => {
    const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } });
    await deschide(page);
    await trimite(page).click();
    await expect(card(page)).toContainText("Scrie-ne cum te cheamă.");
    await expect(card(page)).toContainText("Numărul nu pare complet. Verifică-l o dată.");
    await expect(card(page)).toContainText("Alege ce te interesează.");
    await expect(card(page).getByLabel("Numele tău")).toBeFocused();
    await expect(card(page).getByLabel("Numele tău")).toHaveAttribute("aria-invalid", "true");
    expect(corpuri).toHaveLength(0);
  });

  test("dublu-tap cât se trimite: o singură cerere", async ({ page }) => {
    const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } }, 1500);
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    const asteapta = card(page).getByRole("button", { name: "Se trimite…" });
    await expect(asteapta).toBeDisabled();
    await asteapta.click({ force: true }).catch(() => {});
    await expect(card(page).getByText("Am primit.")).toBeVisible();
    expect(corpuri).toHaveLength(1);
  });

  test("limita de cereri (429, HTML): mesajul de eșec, iar textul rămâne", async ({ page }) => {
    await intercepteaza(page, { status: 429, contentType: "text/html", body: "<html>Too Many Requests</html>" });
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    await expect(card(page)).toContainText("Acum nu merge trimiterea.");
    await expect(card(page).getByLabel("Numele tău")).toHaveValue("Maria Popescu");
    await expect(card(page).getByLabel("Telefon")).toHaveValue("0721 123 456");
    await expect(trimite(page)).toBeEnabled();
  });

  test("serverul spune că telefonul e greșit: greșeala apare la telefon", async ({ page }) => {
    await intercepteaza(page, { status: 400, json: { stare: "invalid", camp: "telefon" } });
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    await expect(card(page)).toContainText("Numărul nu pare complet. Verifică-l o dată.");
    await expect(card(page).getByLabel("Telefon")).toHaveAttribute("aria-invalid", "true");
  });

  test("pe iPhone-uri vechi (fără AbortSignal.timeout) trimiterea tot merge", async ({ page }) => {
    await page.addInitScript(() => { Object.defineProperty(AbortSignal, "timeout", { value: undefined }); });
    await intercepteaza(page, { status: 200, json: { stare: "ok" } });
    await deschide(page);
    await completeaza(page);
    await trimite(page).click();
    await expect(card(page).getByText("Am primit.")).toBeVisible();
  });
});

test.describe("calculatorul", () => {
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
