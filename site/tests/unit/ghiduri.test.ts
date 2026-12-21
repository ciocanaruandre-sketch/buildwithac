import { describe, it, expect } from "vitest";
import path from "node:path";
import {
  ascundeCodul, ghiduriInrudite, idTitlu, incarcaGhiduri, minuteCitit, parametriGhiduri, peCategorii,
} from "@/lib/ghiduri";

const fx = (n: string) => path.join(__dirname, "fixtures", n);
const dev = { productie: false };

describe("incarcaGhiduri", () => {
  it("sortează după publicat, cel mai nou primul", () => {
    expect(incarcaGhiduri(fx("ghiduri"), dev).map((g) => g.slug)).toEqual(["b", "c", "a"]);
  });

  it("exclude exemplu:true când productie=true", () => {
    expect(incarcaGhiduri(fx("ghiduri"), { productie: true }).map((g) => g.slug)).toEqual(["c", "a"]);
  });

  it("aruncă eroare cu numele fișierului când frontmatter-ul e invalid", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-invalid"), dev)).toThrow(/x[\\/]index\.mdx/);
  });

  it("slug din frontmatter == numele dosarului", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-slug-gresit"), dev)).toThrow(/dosar/i);
  });
});

describe("parametriGhiduri", () => {
  it("dă câte un slug pentru fiecare ghid", () => {
    expect(parametriGhiduri(incarcaGhiduri(fx("ghiduri"), dev))).toEqual([{ slug: "b" }, { slug: "c" }, { slug: "a" }]);
  });

  it("fără ghiduri (producție, doar exemple) dă un slug-santinelă — Cache Components refuză lista goală", () => {
    expect(parametriGhiduri([])).toEqual([{ slug: "_" }]);
  });
});

describe("ascundeCodul", () => {
  it("ascunde și blocurile cu ~~~, păstrând pozițiile", () => {
    const corp = "a\n~~~\nș ţ\n~~~\nb";
    const ascuns = ascundeCodul(corp);
    expect(ascuns).toHaveLength(corp.length);
    expect(ascuns).not.toContain("ţ");
    expect(ascuns.startsWith("a\n") && ascuns.endsWith("\nb")).toBe(true);
  });
});

describe("ghidurile pentru firme", () => {
  const firme = incarcaGhiduri(fx("ghiduri-firme"), dev);

  it("ghidul pentru firme are cuprinsul din ##, fără cele din cod, cu id-uri unice", () => {
    const f1 = firme.find((g) => g.slug === "f1")!;
    expect(f1.cuprins).toEqual([
      { id: "cat-costa-pe-tipuri-de-site", titlu: "Cât costă, pe tipuri de site?" },
      { id: "intrebari", titlu: "Întrebări" },
      { id: "intrebari-2", titlu: "Întrebări" },
    ]);
    expect(f1.minute).toBe(3);
    expect(f1.surse).toEqual([]);
    expect(f1.inrudite).toEqual([]);
  });

  it("serviciu necunoscut oprește încărcarea, cu numele fișierului", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-firme-invalid"), dev)).toThrow(/x[\\/]index\.mdx[\s\S]*serviciu/);
  });

  it("ghiduriInrudite: întâi cele din inrudite, apoi aceeași categorie, fără el însuși, max 3", () => {
    const f2 = firme.find((g) => g.slug === "f2")!;
    const f1 = firme.find((g) => g.slug === "f1")!;
    expect(ghiduriInrudite(f2, firme).map((g) => g.slug)).toEqual(["f1"]);
    expect(ghiduriInrudite(f1, firme)).toEqual([]);
    const multe = ["a", "b", "c", "d"].map((s) => ({ ...f1, slug: s }));
    expect(ghiduriInrudite(f1, [f1, ...multe])).toHaveLength(3);
  });

  it("peCategorii: în ordinea CATEGORII, fără categorii goale", () => {
    expect(peCategorii(firme).map((c) => c.categorie)).toEqual(["Site-uri", "Prețuri"]);
  });
});

describe("idTitlu și minuteCitit", () => {
  it("idTitlu", () => {
    expect(idTitlu("Ce plătești în fiecare an")).toBe("ce-platesti-in-fiecare-an");
    expect(idTitlu("  GEO vs. SEO: diferența!  ")).toBe("geo-vs-seo-diferenta");
  });
  it("minuteCitit: minimum 1", () => expect(minuteCitit("două cuvinte")).toBe(1));
});
