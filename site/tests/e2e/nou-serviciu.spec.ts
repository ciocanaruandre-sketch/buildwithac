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
});
