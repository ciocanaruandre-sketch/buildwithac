"use server";

import { revalidatePath } from "next/cache";
import { golesteCoada } from "@/lib/calendar/coada";
import { sincronizeazaDupa } from "@/lib/calendar/dupa";
import { eu } from "@/lib/eu";
import { motivValid, type MotivCategorie } from "@/lib/motive";
import { actiuniPermise, stareDupa, type Actiune } from "@/lib/stari";
import { admin } from "@/lib/supabase/admin";
import { supabase } from "@/lib/supabase/server";
import type { Database } from "@/lib/baza.types";

export type Rezultat = { ok: true } | { ok: false; mesaj: string };
type Schimbare = Database["public"]["Tables"]["lead_uri"]["Update"];
const NEPERMIS = "Nu ai voie să faci asta pe lead-ul ăsta.";

/** Un buton din fișă: mută lead-ul în starea potrivită. Baza de date verifică din nou (RLS + trigger). */
export async function aplicaActiune(
  id: string,
  a: Exclude<Actiune, "ia_lead" | "programeaza">,
  extra: { callbackLa?: string; categorie?: MotivCategorie; motiv?: string } = {},
): Promise<Rezultat> {
  const om = await eu();
  const db = await supabase();
  const { data: l } = await db.from("lead_uri").select("stare, caller_id, closer_id, incercari").eq("id", id).maybeSingle();
  if (!l || !actiuniPermise(l, om.rol, om.id).includes(a)) return { ok: false, mesaj: NEPERMIS };

  // motivul ține doar de „Pierdut”/„Descalificat”: orice altă mutare îl golește
  const schimbare: Schimbare = { stare: stareDupa(a), callback_la: null, motiv: null, motiv_categorie: null };
  if (a === "nu_raspunde") schimbare.incercari = l.incercari + 1;
  if (a === "callback") {
    const la = extra.callbackLa ? new Date(extra.callbackLa) : null;
    if (!la || Number.isNaN(la.getTime()) || la.getTime() <= Date.now()) return { ok: false, mesaj: "Alege o oră din viitor." };
    schimbare.callback_la = la.toISOString();
  }
  if (a === "pierdut" || a === "descalificat") {
    const motiv = extra.motiv?.trim() ?? "";
    const gresit = motivValid(a, extra.categorie, motiv);
    if (gresit) return { ok: false, mesaj: gresit };
    schimbare.motiv_categorie = extra.categorie!;
    schimbare.motiv = extra.categorie === "altceva" ? motiv.slice(0, 500) : null;
  }

  // „Nu mai sunați”: lista și „Descalificat” într-o singură tranzacție (funcția din baza de date)
  if (a === "descalificat" && extra.categorie === "nu_mai_sunati") {
    const { error } = await db.rpc("nu_mai_sunati", { p_lead: id });
    if (error) return { ok: false, mesaj: error.code === "22023" ? error.message : NEPERMIS };
    sincronizeazaDupa();
    revalidatePath(`/lead-uri/${id}`);
    return { ok: true };
  }

  const { error } = await db.from("lead_uri").update(schimbare).eq("id", id);
  if (error) return { ok: false, mesaj: NEPERMIS };
  // lead-ul ieșit din „programat” își pierde discuția viitoare: pleacă și din Google Calendar
  sincronizeazaDupa();
  revalidatePath(`/lead-uri/${id}`);
  return { ok: true };
}

export async function adaugaNotita(id: string, text: string, linkVocal?: string): Promise<Rezultat> {
  const om = await eu();
  const curat = text.trim();
  if (!curat) return { ok: false, mesaj: "Scrie notița." };
  const link = linkVocal?.trim() || null;
  if (link && !/^https?:\/\//.test(link)) return { ok: false, mesaj: "Linkul notei vocale trebuie să înceapă cu https://" };
  const db = await supabase();
  const { error } = await db.from("notite").insert({ lead_id: id, autor_id: om.id, text: curat.slice(0, 5000), link_vocal: link });
  if (error) return { ok: false, mesaj: "Nu poți scrie notițe pe lead-ul ăsta." };
  revalidatePath(`/lead-uri/${id}`);
  return { ok: true };
}

/** „Programează discuția”: totul într-o singură tranzacție, în baza de date (funcția programeaza_discutie). */
export async function programeaza(id: string, closerId: string, incepe: string): Promise<Rezultat> {
  await eu();
  const db = await supabase();
  const { error } = await db.rpc("programeaza_discutie", { p_lead: id, p_closer: closerId, p_incepe: incepe });
  if (error?.code === "23P01") return { ok: false, mesaj: "Ora asta tocmai s-a ocupat. Alege alta." };
  if (error) return { ok: false, mesaj: error.message || NEPERMIS };
  sincronizeazaDupa();
  revalidatePath(`/lead-uri/${id}`);
  return { ok: true };
}

/**
 * „N-a venit” pe o discuție începută (da = true) sau anularea lui (da = false). Baza verifică: doar closerul
 * discuției sau Adminul. Lead-ul programat fără altă discuție viitoare trece în Callback, la același closer.
 */
export async function marcheazaNeprezentat(discutieId: string, da: boolean): Promise<Rezultat> {
  await eu();
  const db = await supabase();
  const { error } = await db.rpc("marcheaza_neprezentat", { d: discutieId, da });
  if (error) return { ok: false, mesaj: error.code === "42501" && error.message ? error.message : NEPERMIS };
  sincronizeazaDupa();
  revalidatePath("/azi");
  return { ok: true };
}

/** Doar Adminul: mută lead-ul la alt caller sau closer (sau îl lasă liber). */
export async function mutaLead(id: string, camp: "caller_id" | "closer_id", la: string | null): Promise<Rezultat> {
  const om = await eu();
  if (om.rol !== "admin") return { ok: false, mesaj: NEPERMIS };
  const db = await supabase();
  const schimbare: Schimbare = camp === "caller_id" ? { caller_id: la || null } : { closer_id: la || null };
  const { error } = await db.from("lead_uri").update(schimbare).eq("id", id);
  // discuția programată trece și ea la closerul nou (trigger-ul discutii_dupa_lead)
  if (error?.code === "23P01") return { ok: false, mesaj: "Closerul ales are deja o discuție la ora aceea. Reprogramează întâi discuția." };
  if (error) return { ok: false, mesaj: NEPERMIS };
  sincronizeazaDupa();
  revalidatePath(`/lead-uri/${id}`);
  return { ok: true };
}

/** Șterge definitiv un lead, cu cererile, notițele, parcursul și discuțiile lui. Doar Adminul (și RLS verifică la fel). */
export async function stergeLead(id: string): Promise<Rezultat> {
  const om = await eu();
  if (om.rol !== "admin") return { ok: false, mesaj: NEPERMIS };
  const db = await supabase();
  const { data: l } = await db.from("lead_uri").select("stare").eq("id", id).maybeSingle();
  if (!l) return { ok: false, mesaj: "Lead-ul nu mai există." };
  if (l.stare === "client") return { ok: false, mesaj: "E client: nu se șterge de aici." };
  const { data: sterse, error } = await db.from("lead_uri").delete().eq("id", id).select("id");
  if (error || !sterse?.length) return { ok: false, mesaj: "Lead-ul n-a putut fi șters. Încearcă din nou." };
  sincronizeazaDupa();
  revalidatePath("/lead-uri");
  return { ok: true };
}

/** „Reîncearcă” pe fișă: discuția intră acum în Google Calendar (se așteaptă răspunsul lui Google). */
export async function reincearcaCalendar(discutieId: string): Promise<Rezultat> {
  await eu();
  // omul trebuie să vadă discuția (RLS); abia apoi lucrează cheia de serviciu
  const { data: d } = await (await supabase()).from("discutii").select("id, lead_id").eq("id", discutieId).maybeSingle();
  if (!d) return { ok: false, mesaj: NEPERMIS };
  const db = admin();
  const { data: rand } = await db.from("calendar_coada").select("id").eq("actiune", "scrie").eq("discutie_id", d.id).maybeSingle();
  if (!rand) await db.from("calendar_coada").insert({ actiune: "scrie", discutie_id: d.id });
  else await db.from("calendar_coada").update({ luat_la: null, incercari: 0 }).eq("id", rand.id);
  const nuMerge = { ok: false as const, mesaj: "N-a mers nici acum. Încearcă puțin mai târziu." };
  try {
    const { esuate } = await golesteCoada(db, fetch, { discutie: d.id });
    revalidatePath(`/lead-uri/${d.lead_id}`);
    return esuate ? nuMerge : { ok: true };
  } catch (e) {
    console.error("calendar: reîncercarea", e);
    return nuMerge;
  }
}
