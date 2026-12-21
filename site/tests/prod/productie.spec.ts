import { test, expect } from "@playwright/test";

test.describe("producție", () => {
  test("prima pagină și paginile de serviciu se indexează", async ({ page, request }) => {
    for (const cale of ["/", "/servicii/site-de-prezentare", "/ghiduri", "/ghiduri/cat-costa-un-site-de-prezentare"]) {
      expect((await page.goto(cale))!.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    }
    expect(await (await request.get("/robots.txt")).text()).toContain("Allow: /");
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).toContain("/servicii/crm<");
    expect(xml).not.toContain("exemplu");
    expect(xml).not.toContain("/nou");
  });

  test("tutorialele vechi duc la lista de ghiduri", async ({ request }) => {
    for (const slug of ["site-uri-fara-aer-de-ai", "animatii-video-cu-claude", "claude-tradingview-mcp", "harvey-agent-clienti", "clipuri-cu-claude-pe-vocea-ta", "raspuns-in-primul-minut"]) {
      const raspuns = await request.get(`/ghiduri/${slug}`, { maxRedirects: 0 });
      expect([raspuns.status(), raspuns.headers()["location"]]).toEqual([308, "/ghiduri"]);
    }
  });

  test("site-urile concept merg și nu intră în căutări", async ({ request }) => {
    for (const slug of ["clinica", "frizerie", "tatuaje"]) {
      const r = await request.get(`/concepte/${slug}`);
      expect(r.status()).toBe(200);
      expect(r.headers()["x-robots-tag"]).toContain("noindex");
    }
    expect((await request.get("/concepte/altceva")).status()).toBe(404);
  });

  for (const [selector, tinta] of [[".concept a", "#portofoliu h2"], ["footer a", "#formular"]] as const) {
    test(`din concept, ${selector} ajunge la ${tinta}`, async ({ page }) => {
      await page.goto("/concepte/clinica");
      await page.locator(selector).click();
      await page.waitForURL(/#/);
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(2500);
      await expect(page.locator(tinta)).toBeInViewport();
    });
  }

  test("un ghid inexistent duce la 404-ul nostru", async ({ page }) => {
    // slug nou la fiecare rulare: prima cerere, nu una din cache, trebuie să dea 404
    const r = await page.goto(`/ghiduri/nu-exista-${Date.now()}`);
    expect(r!.status()).toBe(404);
    await expect(page.getByRole("link", { name: /ghiduri/i }).first()).toBeVisible();
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  });
});

test.describe("PDF-urile", () => {
  test("robots.txt nu le ascunde, iar PDF-ul răspunde cu noindex", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).not.toContain("/pdf/");
    const r = await request.get("/pdf/harvey-agent-clienti-ef000b11d20a.pdf");
    expect(r.status()).toBe(200);
    expect(r.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  });
});
