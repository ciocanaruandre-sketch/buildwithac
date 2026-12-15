import { test, expect, type Page } from "@playwright/test";

// Homepage-ul nou (/nou, ciornă): formularul „analiză gratuită” și calculatorul, în variantele de ales.
const VARIANTE = ["a", "b", "c"] as const;

const card = (page: Page) => page.locator("#formular");
const trimite = (page: Page) => card(page).getByRole("button", { name: "Vreau analiza gratuită" });

/** Interceptează /api/contact și ține minte ce s-a trimis. */
async function intercepteaza(page: Page, raspuns: { status: number; json?: object }) {
  const corpuri: Record<string, unknown>[] = [];
  await page.route("**/api/contact", async (r) => {
    corpuri.push(r.request().postDataJSON());
    await r.fulfill(raspuns);
  });
  return corpuri;
}

/** Pagina e gata (hidratată) abia când cardul are data-hidratat: înainte, clicurile pe pastile se pierd. */
async function deschide(page: Page, url: string) {
  await page.goto(url);
  await expect(card(page)).toHaveAttribute("data-hidratat", "true");
}

/** Varianta C e pe pași: „Continuă” duce la pasul următor. */
async function continua(page: Page, v: string) {
  if (v === "c") await card(page).getByRole("button", { name: "Continuă" }).click();
}

async function completeaza(page: Page, v: string) {
  await card(page).getByRole("button", { name: "Site", exact: true }).click();
  await continua(page, v);
  await card(page).getByLabel("Numele tău").fill("Maria Popescu");
  await card(page).getByLabel("Telefon").fill("0721 123 456");
  await continua(page, v);
}

test.describe("/nou: formularul analizei gratuite", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  for (const v of VARIANTE) {
    test(`varianta ${v}: trimite cererea și mulțumește`, async ({ page }) => {
      const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } });
      await deschide(page, `/nou?form=${v}`);
      await completeaza(page, v);
      await expect(trimite(page)).toBeEnabled();
      await trimite(page).click();
      await expect(card(page).getByText("Am primit.")).toBeVisible();
      expect(corpuri[0]).toMatchObject({ nume: "Maria Popescu", telefon: "0721 123 456", serviciu: "site" });
    });

    test(`varianta ${v}: dacă trimiterea pică, arată WhatsApp`, async ({ page }) => {
      await intercepteaza(page, { status: 500, json: { stare: "eroare" } });
      await deschide(page, `/nou?form=${v}`);
      await completeaza(page, v);
      await expect(trimite(page)).toBeEnabled();
      await trimite(page).click();
      await expect(card(page).getByRole("status").filter({ hasText: "WhatsApp" })).toBeVisible();
    });
  }

  test("fără nume, nu trimite și spune ce lipsește", async ({ page }) => {
    const corpuri = await intercepteaza(page, { status: 200, json: { stare: "ok" } });
    await deschide(page, "/nou?form=a");
    await card(page).getByRole("button", { name: "Site", exact: true }).click();
    await card(page).getByLabel("Telefon").fill("0721 123 456");
    await expect(trimite(page)).toBeEnabled();
    await trimite(page).click();
    await expect(card(page).getByText("Scrie-ne cum te cheamă.")).toBeVisible();
    expect(corpuri).toHaveLength(0);
  });

  test("comutatorul schimbă varianta și o scrie în adresă", async ({ page }) => {
    await deschide(page, "/nou?form=a");
    await page.getByRole("group", { name: "Formular" }).getByRole("button", { name: "B", exact: true }).click();
    await expect(page).toHaveURL(/form=b/);
    await expect(card(page)).toHaveAttribute("data-varianta", "b");
  });
});
