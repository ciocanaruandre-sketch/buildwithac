"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { serviciuDinLink, verificaCerere, type CampContact, type CheieServiciu } from "@/lib/contact";
import { useHidratat } from "@/lib/hidratat";
import { limitaTimp } from "@/lib/limita-timp";
import { CHEIE_STOCARE_UTM } from "@/lib/utm";

/** Din ce link a venit omul (ținut minte de PastreazaUtm). Fără stocare → {}. */
function utmPastrat(): unknown {
  try {
    return JSON.parse(sessionStorage.getItem(CHEIE_STOCARE_UTM) ?? "{}");
  } catch {
    return {};
  }
}

const nimic = () => () => {};

/**
 * Tot ce face formularul „analiză gratuită”, fără aspect: îl folosesc și homepage-ul (`FormularContact`), și `/nou`.
 * `implicit`: serviciul ales din oficiu pe pagina lui (de ex. „site” pe /nou/servicii/site-de-prezentare).
 * Ascultă „contact:serviciu” (alege pastila) și „contact:calcul” (scrie cifrele calculatorului în „Descriere”).
 */
/** `ghid`: slug-ul ghidului pe care stă formularul (ajunge în e-mail). */
export function useFormularContact(implicit?: CheieServiciu, ghid?: string) {
  const [ales, setServiciu] = useState<CheieServiciu | null>(null);
  // linkul unei reclame poate aduce serviciul deja ales (`?serviciu=`); un clic pe altă pastilă câștigă
  const dinLink = useSyncExternalStore(nimic, () => serviciuDinLink(location.search), () => null);
  // pagina unui serviciu îl aduce deja ales (`implicit`); linkul reclamei și clicul omului câștigă
  const serviciu = ales ?? dinLink ?? implicit ?? null;
  const [greseli, setGreseli] = useState<CampContact[]>([]);
  const [stare, setStare] = useState<"trimite" | "ok" | "esec" | null>(null);
  const hidratat = useHidratat();
  const seTrimite = useRef(false);
  const campuri = useRef<Partial<Record<CampContact, HTMLElement | null>>>({});
  const mesajOk = useRef<HTMLDivElement>(null);
  const ultimulCalcul = useRef("");

  useEffect(() => {
    const alege = (e: Event) => {
      setServiciu((e as CustomEvent<CheieServiciu>).detail);
      setGreseli((g) => g.filter((x) => x !== "serviciu"));
    };
    // cifrele din calculator; textul scris de om nu se atinge niciodată
    const scrieCalcul = (e: Event) => {
      const el = campuri.current.descriere as HTMLTextAreaElement | null | undefined;
      const text = (e as CustomEvent<string>).detail;
      if (!el || (el.value.trim() && el.value !== ultimulCalcul.current)) return;
      el.value = ultimulCalcul.current = text;
      // câmpul crește cât textul (cu tot cu „Estimare prudentă…”); gol, revine la înălțimea lui
      el.style.height = "";
      if (text) el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
      setGreseli((g) => g.filter((x) => x !== "descriere"));
    };
    window.addEventListener("contact:serviciu", alege);
    window.addEventListener("contact:calcul", scrieCalcul);
    return () => {
      window.removeEventListener("contact:serviciu", alege);
      window.removeEventListener("contact:calcul", scrieCalcul);
    };
  }, []);

  useEffect(() => { if (stare === "ok") mesajOk.current?.focus(); }, [stare]);

  const arata = (lista: CampContact[]) => {
    setGreseli(lista);
    if (lista.length) campuri.current[lista[0]]?.focus();
  };
  const curata = (camp: CampContact) => setGreseli((g) => g.filter((x) => x !== camp));
  const alege = (c: CheieServiciu) => { setServiciu(c); curata("serviciu"); };

  async function trimite(e: FormEvent<HTMLFormElement>, greseliCunoscute: readonly CampContact[]) {
    e.preventDefault();
    if (seTrimite.current) return;
    // citim din câmpuri, nu din stare: pe un telefon lent omul poate scrie înainte ca pagina să fie gata
    const f = new FormData(e.currentTarget);
    const date = { nume: f.get("nume"), telefon: f.get("telefon"), serviciu, descriere: f.get("descriere") ?? "", website: f.get("website") ?? "", utm: utmPastrat(), ...(ghid ? { ghid } : {}) };
    const verificata = verificaCerere(date);
    if ("greseli" in verificata) return arata(verificata.greseli);
    arata([]);
    seTrimite.current = true;
    setStare("trimite");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(date), signal: limitaTimp(20000) });
      const corp = (await r.json()) as { stare?: string; camp?: CampContact };
      if (corp.stare === "ok") return setStare("ok");
      if (corp.stare === "invalid" && corp.camp && greseliCunoscute.includes(corp.camp)) { setStare(null); return arata([corp.camp]); }
      setStare("esec");
    } catch {
      setStare("esec");
    } finally {
      seTrimite.current = false;
    }
  }

  /** `ref` pentru un câmp: hook-ul îl ține minte ca să mute focusul pe prima greșeală. */
  const leaga = (c: CampContact) => (el: HTMLElement | null) => { campuri.current[c] = el; };

  /** Atributele de accesibilitate ale unui câmp; mesajul de greșeală are id-ul `<prefix>-greseala-<camp>`. */
  const campAria = (c: CampContact, prefix = "contact") => ({
    "aria-invalid": greseli.includes(c) || undefined,
    "aria-describedby": greseli.includes(c) ? `${prefix}-greseala-${c}` : undefined,
  });

  return { serviciu, alege, greseli, curata, stare, hidratat, leaga, mesajOk, trimite, campAria };
}
