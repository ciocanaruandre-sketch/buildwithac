import { beforeEach, describe, expect, it, vi } from "vitest";
import { CHEIE_ACORD, citesteAcord, scrieAcord } from "@/lib/acord";
import { clarityPeGazda, pornesteClarity } from "@/lib/clarity";

const ZI = 86_400_000;
const T0 = new Date("2026-12-01T10:00:00Z");

describe("acordul pentru cookie-uri", () => {
  beforeEach(() => localStorage.clear());

  it("fără nimic salvat, nu e acord", () => expect(citesteAcord(T0)).toBeNull());

  it("scrie și citește înapoi", () => {
    expect(scrieAcord(true, T0)).toEqual({ versiune: 1, data: T0.toISOString(), statistici: true });
    expect(citesteAcord(T0)?.statistici).toBe(true);
  });

  it("refuzul se ține minte", () => {
    scrieAcord(false, T0);
    expect(citesteAcord(T0)?.statistici).toBe(false);
  });

  it("e valabil 182 de zile, apoi expiră", () => {
    scrieAcord(true, T0);
    expect(citesteAcord(new Date(+T0 + 181 * ZI))).not.toBeNull();
    expect(citesteAcord(new Date(+T0 + 183 * ZI))).toBeNull();
  });

  it("altă versiune = acord nou", () => {
    localStorage.setItem(CHEIE_ACORD, JSON.stringify({ versiune: 0, data: T0.toISOString(), statistici: true }));
    expect(citesteAcord(T0)).toBeNull();
  });

  it("ignoră ce nu e JSON sau n-are forma bună", () => {
    for (const v of ["{", "null", "[]", '{"versiune":1}', '{"versiune":1,"data":"x","statistici":true}', '{"versiune":1,"data":"2026-12-01T10:00:00.000Z","statistici":"da"}']) {
      localStorage.setItem(CHEIE_ACORD, v);
      expect(citesteAcord(T0)).toBeNull();
    }
  });

  it("fără localStorage nu aruncă", () => {
    const get = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("privat"); });
    const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("privat"); });
    expect(citesteAcord(T0)).toBeNull();
    expect(() => scrieAcord(true, T0)).not.toThrow();
    get.mockRestore();
    set.mockRestore();
  });
});

describe("Clarity", () => {
  it("doar pe domeniul site-ului și local", () => {
    for (const g of ["buildwithac.ro", "www.buildwithac.ro", "localhost"]) expect(clarityPeGazda(g)).toBe(true);
    for (const g of ["buildwithac-abc123.vercel.app", "crm.buildwithac.ro", "evil-buildwithac.ro"]) expect(clarityPeGazda(g)).toBe(false);
  });

  it("pornesteClarity adaugă scriptul o singură dată și trimite acordul", () => {
    pornesteClarity("zlur3pmapw");
    pornesteClarity("zlur3pmapw");
    expect(document.querySelectorAll('script[src="https://www.clarity.ms/tag/zlur3pmapw"]')).toHaveLength(1);
    const apeluri = (window.clarity?.q ?? []).map((a) => Array.from(a as ArrayLike<unknown>));
    expect(apeluri).toContainEqual(["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }]);
  });
});
