import { describe, it, expect } from "vitest";
import { extrageCuprins, minuteCitit, type GhidFirme } from "@/lib/ghiduri";
import { verificaGhidFirme, type Problema } from "@/lib/verificare";

const BAZA = `## Ce primești

Text simplu despre site.

<Pret serviciu="site-de-prezentare" />

## Ce plătești în fiecare an

Domeniul și găzduirea.
`;

function ghid(corp: string, extra: Partial<GhidFirme> = {}): GhidFirme {
  return {
    tip: "firme", titlu: "Cât costă un site", slug: "cat-costa", descriere: "Descriere scurtă.",
    actualizat: new Date("2026-12-10"), publicat: new Date("2026-12-10"), exemplu: false,
    categorie: "Prețuri", serviciu: "site-de-prezentare", raspuns: "Pornește de la prețul de pe pagina serviciului.",
    intrebari: [{ q: "Include TVA?", a: "Nu." }], surse: [], inrudite: [],
    corp, dosar: "cat-costa", cuprins: extrageCuprins(corp), minute: minuteCitit(corp), ...extra,
  };
}

const o = { slugFirme: ["cat-costa", "alt-ghid"], azi: new Date("2026-12-17") };
const erori = (p: Problema[]) => p.filter((x) => x.nivel === "eroare").map((x) => x.mesaj);
const avert = (p: Problema[]) => p.filter((x) => x.nivel === "avertisment").map((x) => x.mesaj);
const E = (corp: string, extra?: Partial<GhidFirme>) => erori(verificaGhidFirme(ghid(corp, extra), o)).join("\n");
const A = (corp: string, extra?: Partial<GhidFirme>) => avert(verificaGhidFirme(ghid(corp, extra), o)).join("\n");

describe("verificaGhidFirme — erori", () => {
  it("un ghid valid n-are probleme", () => expect(verificaGhidFirme(ghid(BAZA), o)).toEqual([]));
  it("exemplu: true", () => expect(E(BAZA, { exemplu: true })).toMatch(/exemplu/));
  it("sedila în corp", () => expect(E(BAZA + "\nşi")).toMatch(/sedil/));
  it("sedila în răspuns", () => expect(E(BAZA, { raspuns: "Aşa." })).toMatch(/sedil.*raspuns/));
  it("sedila în întrebări", () => expect(E(BAZA, { intrebari: [{ q: "Ţine?", a: "Da." }] })).toMatch(/sedil/));
  it("etichetă nepermisă", () => expect(E(BAZA + '\n<Pas titlu="x">y</Pas>')).toMatch(/<Pas>/));
  it("<Pret> cu serviciu necunoscut", () => expect(E(BAZA + '\n<Pret serviciu="nu-exista" />')).toMatch(/nu-exista/));
  it("un titlu # în corp", () => expect(E("# Titlu mare\n\n" + BAZA)).toMatch(/un singur titlu|# /));
  it("niciun ##", () => expect(E("Doar text.")).toMatch(/##/));
  it.each(["## Cu `cod`", "## Cu [link](https://x.ro)", "## Cu *italic*", "## Cu <b>"])("titlu ## cu marcaj: %s", (t) =>
    expect(E(BAZA + "\n" + t + "\n\ntext")).toMatch(/text simplu/));
  it("inrudite cu un slug necunoscut", () => expect(E(BAZA, { inrudite: ["nu-e"] })).toMatch(/nu-e/));
  it("text de umplutură", () => expect(E(BAZA + "\nTODO")).toMatch(/umplutur/));
  it.each(["pentru firme mici", "o Firmă mică", "afaceri mici"])("„%s” în corp", (t) => expect(E(BAZA + "\n" + t)).toMatch(/firme mici/));
  it.each(["firmele mici", "Firmelor mici", "afacerile mici", "afacerilor mici", "micile firme", "firme mai mici"])("„%s” în corp (formele cu articol)", (t) =>
    expect(E(BAZA + "\n" + t)).toMatch(/firme mici/));
  it("„mici” în alt sens nu e prins", () => expect(E(BAZA + "\nPrețuri mici pentru firme.")).not.toMatch(/firme mici/));
  it("un paragraf urmat de --- devine titlu fără să fie în cuprins", () => expect(E(BAZA + "\nUn paragraf\n---\n")).toMatch(/---/));
  it("un paragraf urmat de === la fel", () => expect(E(BAZA + "\nUn paragraf\n===\n")).toMatch(/===|---/));
  it("--- după un rând gol e doar o linie despărțitoare", () => expect(E(BAZA + "\nUn paragraf\n\n---\n")).not.toMatch(/---/));
  it("un ## mutat cu spații spre dreapta", () => expect(E(BAZA + "\n  ## Ascuns\n\ntext")).toMatch(/spații/));
  it("„firme mici” în descriere", () => expect(E(BAZA, { descriere: "Site-uri pentru firme mici." })).toMatch(/firme mici/));
  it("actualizat în viitor", () => expect(E(BAZA, { actualizat: new Date("2026-12-20"), publicat: new Date("2026-12-01") })).toMatch(/viitor/));
  it("publicat după actualizat", () => expect(E(BAZA, { publicat: new Date("2026-12-12") })).toMatch(/publicat/));
});

describe("verificaGhidFirme — avertismente", () => {
  it("linia lungă", () => expect(A(BAZA + "\nAsta — aia")).toMatch(/linie lung/));
  it("descriere peste 160", () => expect(A(BAZA, { descriere: "x".repeat(161) })).toMatch(/160/));
  it("titlul pentru Google peste 60", () => expect(A(BAZA, { titlu: "x".repeat(61) })).toMatch(/60/));
  it("titluSeo scurt acoperă un titlu lung", () => expect(A(BAZA, { titlu: "x".repeat(61), titluSeo: "Scurt" })).not.toMatch(/60/));
  it("actualizat acum peste 90 de zile", () =>
    expect(A(BAZA, { actualizat: new Date("2026-08-01"), publicat: new Date("2026-08-01") })).toMatch(/90 de zile/));
  it("o sumă scrisă de mână", () => expect(A(BAZA + "\nCostă 450 € pe an.")).toMatch(/prețul nostru la zi/));
  it("<Pret> nu e o sumă scrisă de mână", () => expect(A(BAZA)).not.toMatch(/prețul nostru/));
});
