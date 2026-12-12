// „Nu mai sunați”: lista de numere, butonul din fișă (funcția nu_mai_sunati) și ce se întâmplă după.
import { afterAll, describe, expect, it } from "vitest";
import { primesteCerere } from "@/lib/intrare";
import { admin, conecteazaCa, idDe, leadDeTest, sterge } from "./ajutor";

const lead_uri: string[] = [];
const numere: string[] = [];
afterAll(async () => {
  for (const id of lead_uri) await sterge(id);
  if (numere.length) await admin().from("nu_mai_sunati").delete().in("telefon_norm", numere);
});

async function leadAl(cont: "caller" | "caller2") {
  const l = await leadDeTest({ caller_id: await idDe(cont), stare: "a_raspuns" });
  lead_uri.push(l.id);
  numere.push(l.telefon_norm!);
  return l;
}
const peLista = async (tel: string) => (await admin().from("nu_mai_sunati").select("telefon_norm").eq("telefon_norm", tel).maybeSingle()).data !== null;

describe("butonul „Nu mai sunați”", () => {
  it("pe lead-ul lui: numărul intră pe listă, lead-ul e Descalificat cu motivul „nu_mai_sunati”", async () => {
    const l = await leadAl("caller");
    const caller = await conecteazaCa("caller");
    const { error } = await caller.rpc("nu_mai_sunati", { p_lead: l.id });
    expect(error).toBeNull();
    expect(await peLista(l.telefon_norm!)).toBe(true);
    const { data } = await admin().from("lead_uri").select("stare, motiv_categorie").eq("id", l.id).single();
    expect(data).toEqual({ stare: "descalificat", motiv_categorie: "nu_mai_sunati" });
    const ev = await admin().from("evenimente").select("detalii").eq("lead_id", l.id).eq("tip", "stare");
    expect(ev.data?.at(-1)?.detalii).toMatchObject({ in: "descalificat", categorie: "nu_mai_sunati" });
  });

  it("pe lead-ul altuia: refuzat, nimic pe listă, starea neschimbată", async () => {
    const l = await leadAl("caller2");
    const caller = await conecteazaCa("caller");
    const { error } = await caller.rpc("nu_mai_sunati", { p_lead: l.id });
    expect(error?.code).toBe("42501");
    expect(await peLista(l.telefon_norm!)).toBe(false);
    expect((await admin().from("lead_uri").select("stare").eq("id", l.id).single()).data?.stare).toBe("a_raspuns");
  });

  it("constructorul nu are voie", async () => {
    const l = await leadAl("caller");
    const c = await conecteazaCa("constructor");
    const { error } = await c.rpc("nu_mai_sunati", { p_lead: l.id });
    expect(error).not.toBeNull();
    expect(await peLista(l.telefon_norm!)).toBe(false);
  });
});

describe("lista", () => {
  it("callerul o citește, dar nu scrie și nu șterge în ea; Adminul șterge", async () => {
    const l = await leadAl("caller");
    const caller = await conecteazaCa("caller");
    await caller.rpc("nu_mai_sunati", { p_lead: l.id });
    const citit = await caller.from("nu_mai_sunati").select("telefon_norm").eq("telefon_norm", l.telefon_norm!);
    expect(citit.data).toHaveLength(1);

    const scris = await caller.from("nu_mai_sunati").insert({ telefon_norm: `4070${Date.now().toString().slice(-7)}` });
    expect(scris.error).not.toBeNull();
    await caller.from("nu_mai_sunati").delete().eq("telefon_norm", l.telefon_norm!);
    expect(await peLista(l.telefon_norm!)).toBe(true);

    const a = await conecteazaCa("admin");
    await a.from("nu_mai_sunati").delete().eq("telefon_norm", l.telefon_norm!);
    expect(await peLista(l.telefon_norm!)).toBe(false);
  });

  it("numărul nu mai poate fi adăugat de mână, nici de Admin; rămâne pe listă și după ștergerea lead-ului", async () => {
    const l = await leadAl("caller");
    await (await conecteazaCa("caller")).rpc("nu_mai_sunati", { p_lead: l.id });
    await sterge(l.id);
    expect(await peLista(l.telefon_norm!)).toBe(true);

    for (const cont of ["caller", "admin"] as const) {
      const db = await conecteazaCa(cont);
      const { error } = await db
        .from("lead_uri")
        .insert({ nume: "Din nou", telefon: l.telefon, telefon_norm: l.telefon_norm, serviciu: "site", sursa: "cold_calling", caller_id: await idDe(cont), creat_de: await idDe(cont) });
      expect(error?.message).toContain("Nu mai sunați");
    }
  });

  it("omul care scrie singur din formularul site-ului iese de pe listă", async () => {
    const l = await leadAl("caller");
    await (await conecteazaCa("caller")).rpc("nu_mai_sunati", { p_lead: l.id });
    const r = await primesteCerere(
      { nume: "Test Revine", telefon: l.telefon, email: null, serviciu: "site", sursa: "formular_site", raspunsuri: [], utm: {}, idExtern: null },
      admin(),
    );
    expect(r.id).toBe(l.id);
    expect(await peLista(l.telefon_norm!)).toBe(false);
    expect((await admin().from("lead_uri").select("stare").eq("id", l.id).single()).data?.stare).toBe("nou");
  });
});
