import { describe, it, expect } from "vitest";
import { jsonLdGhid, minuteText } from "@/lib/seo-ghid";
import { SITE } from "@/lib/config";
import type { GhidFirme } from "@/lib/ghiduri";

const g = {
  tip: "firme", titlu: "Cât costă un site", slug: "cat-costa", descriere: "Descriere.", exemplu: false,
  actualizat: new Date("2026-12-10"), publicat: new Date("2026-12-01"), categorie: "Prețuri", serviciu: "site-de-prezentare",
  raspuns: "R.", intrebari: [{ q: "q", a: "a" }], surse: [], inrudite: [], corp: "", dosar: "cat-costa", cuprins: [], minute: 1,
} satisfies GhidFirme;
const url = `${SITE.url}/ghiduri/cat-costa`;

describe("jsonLdGhid", () => {
  const [articol, firimituri] = jsonLdGhid(g, url);
  it("Article cu titlul, datele, autorul și editorul buildwithac", () => {
    expect(articol).toMatchObject({
      "@context": "https://schema.org", "@type": "Article", headline: "Cât costă un site", description: "Descriere.",
      datePublished: "2026-12-01T00:00:00.000Z", dateModified: "2026-12-10T00:00:00.000Z", mainEntityOfPage: url,
      author: { "@type": "Organization", name: "buildwithac", url: SITE.url },
      publisher: { "@type": "Organization", name: "buildwithac", url: SITE.url },
    });
  });
  it("BreadcrumbList cu Acasă, Ghiduri și ghidul", () => {
    expect(firimituri).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Acasă", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Ghiduri", item: `${SITE.url}/ghiduri` },
        { "@type": "ListItem", position: 3, name: "Cât costă un site", item: url },
      ],
    });
  });
});

it("minuteText: acordul cu numărul", () => {
  expect([1, 3, 19, 20, 21, 100, 101].map(minuteText)).toEqual(["1 minut", "3 minute", "19 minute", "20 de minute", "21 de minute", "100 de minute", "101 minute"]);
});
