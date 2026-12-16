"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Doar cât alegem (2026-12-17): 4 variante de logo pe paginile noi, `?logo=a|b|c|d`.
// Toate stau în pagină, iar html[data-logo] o arată doar pe cea aleasă (bara de sus și subsolul se schimbă împreună).
// A „Vișiniul” (literele rotunde, în gradientul vișiniu) · B „Cerneala” (aceleași litere, negre)
// C „Cuvântul” (fără desen, doar numele) · D „Monograma” (pătratul vișiniu cu „ac”).
type V = "a" | "b" | "c" | "d";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Vișiniul" },
  { id: "b", nume: "Cerneala" },
  { id: "c", nume: "Cuvântul" },
  { id: "d", nume: "Monograma" },
];

/** Logo-ul (semnul + numele). `mare` = în subsol, ca să se vadă forma. */
export function Logo({ mare = false }: { mare?: boolean }) {
  return (
    <span className={mare ? "lg lg-mare" : "lg"}>
      <span className="lg-v lg-a"><i className="lg-masca" aria-hidden="true" />buildwithac</span>
      <span className="lg-v lg-b"><i className="lg-masca" aria-hidden="true" />buildwithac</span>
      <span className="lg-v lg-c">build<em>with</em>ac</span>
      <span className="lg-v lg-d"><i className="lg-mono" aria-hidden="true"><em>ac</em></i>buildwithac</span>
    </span>
  );
}

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("logo");
  return m === "b" || m === "c" || m === "d" ? m : "a";
}
const faraAbonare = () => () => {};

export function ComutatorLogo() {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;

  useEffect(() => {
    document.documentElement.dataset.logo = v;
    return () => { delete document.documentElement.dataset.logo; };
  }, [v]);

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("logo", id);
    history.replaceState(null, "", u);
  };

  return (
    <div className="lg-comutator" role="group" aria-label="Varianta logo-ului">
      <span>Logo</span>
      {VARIANTE.map((x) => (
        <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
          {x.id.toUpperCase()}<b> {x.nume}</b>
        </button>
      ))}
    </div>
  );
}
