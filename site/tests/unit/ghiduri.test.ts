import { describe, it, expect } from "vitest";
import path from "node:path";
import {
  ascundeCodul, doarTutoriale, extragePasi, ghiduriInrudite, idTitlu, incarcaGhiduri, minuteCitit, numeroteazaPasii, parametriGhiduri, peCategorii,
  type GhidFirme, type GhidTutorial,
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

  it("aruncă eroare la slug duplicat", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-dup-slug"), dev)).toThrow(/slug/i);
  });

  it("aruncă eroare la cuvânt duplicat", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-dup-cuvant"), dev)).toThrow(/cuv[aâ]nt/i);
  });

  it("slug din frontmatter == numele dosarului", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-slug-gresit"), dev)).toThrow(/dosar/i);
  });

  it("extrage pașii în ordine", () => {
    const [g] = doarTutoriale(incarcaGhiduri(fx("ghiduri"), dev));
    expect(g.pasi).toEqual([
      { id: "pas-1", titlu: "Unu" },
      { id: "pas-2", titlu: "Doi" },
      { id: "pas-3", titlu: "Trei" },
    ]);
  });

  it("demo=15 completează până la 15 cu copii, cu slug și cuvânt unice", () => {
    const g = doarTutoriale(incarcaGhiduri(fx("ghiduri"), { productie: false, demo: 15 }));
    expect(g).toHaveLength(15);
    expect(new Set(g.map((x) => x.slug)).size).toBe(15);
    expect(new Set(g.map((x) => x.cuvant)).size).toBe(15);
    expect(g[0].slug).toBe("b");
    expect(g.find((x) => x.slug === "b-2")?.dosar).toBe("b");
  });

  it("demo e ignorat în producție", () => {
    expect(incarcaGhiduri(fx("ghiduri"), { productie: true, demo: 15 })).toHaveLength(2);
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

describe("pașii", () => {
  const corp = [
    '<Pas titlu="Unu">a</Pas>',
    "```jsx\n<Pas titlu=\"Din cod\">x</Pas>\n```",
    "Text cu `<Pas titlu=\"inline\">` în el.",
    '<Pas\n  titlu="Doi">b</Pas>',
  ].join("\n\n");

  it("ignoră <Pas> din cod și prinde titlu pe alt rând", () =>
    expect(extragePasi(corp)).toEqual([{ id: "pas-1", titlu: "Unu" }, { id: "pas-2", titlu: "Doi" }]));

  it("numerotează doar pașii adevărați, în aceeași ordine", () => {
    const n = numeroteazaPasii(corp);
    expect(n).toContain('<Pas id="pas-1" n="1" titlu="Unu"');
    expect(n).toContain('<Pas id="pas-2" n="2"\n  titlu="Doi"');
    expect(n).toContain('```jsx\n<Pas titlu="Din cod">');
    expect(n).toContain('`<Pas titlu="inline">`');
  });

  it("un <Pas> fără titlu=\"…\" oprește încărcarea, cu numele fișierului", () =>
    expect(() => incarcaGhiduri(fx("ghiduri-pas-fara-titlu"), dev)).toThrow(/x[\\/]index\.mdx[\s\S]*titlu/));
});

describe("pașii cu ` în titlu", () => {
  it("titlul cu cod inline rămâne întreg în cuprins", () =>
    expect(extragePasi('<Pas titlu="Instalezi `gsap`">x</Pas>')).toEqual([{ id: "pas-1", titlu: "Instalezi `gsap`" }]));
  it("un ` singur în titlu nu înghite pasul", () =>
    expect(extragePasi('<Pas titlu="Apasă tasta `">x</Pas> apoi `cod`\n\n<Pas titlu="Doi">y</Pas>').map((p) => p.titlu))
      .toEqual(["Apasă tasta `", "Doi"]));
  it("codul inline din text tot se ignoră", () =>
    expect(extragePasi('Scrie `<Pas titlu="nu">` aici.\n\n<Pas titlu="Da">x</Pas>').map((p) => p.titlu)).toEqual(["Da"]));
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

describe("tipurile de ghid", () => {
  const toate = incarcaGhiduri(fx("ghiduri-mixte"), dev);
  const firme = toate.filter((g): g is GhidFirme => g.tip === "firme");

  it("fără tip = tutorial, cu toate câmpurile de azi", () => {
    const t = toate.find((g) => g.slug === "t")!;
    expect(t.tip).toBe("tutorial");
    expect((t as GhidTutorial).pasi.length).toBeGreaterThan(0);
    expect((t as GhidTutorial).cuvant).toBe("TTT");
  });

  it("ghidul pentru firme are cuprinsul din ##, fără cele din cod, cu id-uri unice", () => {
    const f1 = toate.find((g) => g.slug === "f1") as GhidFirme;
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

  it("ghidurile pentru firme n-au cuvânt", () => {
    expect(firme.every((g) => !("cuvant" in g))).toBe(true);
  });

  it("doarTutoriale lasă afară ghidurile pentru firme (adresa veche nu le găsește)", () => {
    expect(doarTutoriale(toate).map((g) => g.slug)).toEqual(["t"]);
    expect(doarTutoriale(toate).find((g) => g.slug === "f1")).toBeUndefined();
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

describe("demo cu ghiduri pentru firme", () => {
  it("demo completează doar tutorialele, ghidurile pentru firme rămân cum sunt", () => {
    const g = incarcaGhiduri(fx("ghiduri-mixte"), { productie: false, demo: 5 });
    expect(doarTutoriale(g)).toHaveLength(5);
    expect(g.filter((x) => x.tip === "firme").map((x) => x.slug).sort()).toEqual(["f1", "f2"]);
  });
});
