"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

// Doar cât alegem (2026-12-17): variantele de logo pe paginile noi, `?logo=a|e|f|g|h`.
// Toate stau în pagină, iar html[data-logo] o arată doar pe cea aleasă (bara de sus și subsolul se schimbă împreună).
// A „Vișiniul” (literele rotunde de acum, în vișiniu; B, C, D scoase după ce Andrei a ales A dintre ele)
// Semne noi, fără litere (logo-ul SimplifyWeb e o buclă din linie, deci aici doar forme pline):
// E „Arcul” (o ușă cu soarele care răsare în prag) · F „Treptele” (site → automatizări → CRM) · G „Floarea” (rotunjimile anilor '70 din A)
// H „Piesele” (două piese care se îmbină: „build with”, construim împreună cu clientul).
type V = "a" | "e" | "f" | "g" | "h";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Vișiniul" },
  { id: "e", nume: "Arcul" },
  { id: "f", nume: "Treptele" },
  { id: "g", nume: "Floarea" },
  { id: "h", nume: "Piesele" },
];

const PETALE = Array.from({ length: 8 }, (_, i) => {
  const t = (i * Math.PI) / 4;
  return { cx: +(16 + 8.6 * Math.sin(t)).toFixed(2), cy: +(16 - 8.6 * Math.cos(t)).toFixed(2) };
});

/** Un semn nou, în gradientul vișiniu. */
function Semn({ v }: { v: Exclude<V, "a"> }) {
  const id = useId().replace(/:/g, "");
  const f = `url(#${id})`;
  return (
    <svg className="lg-semn" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#c23a4e" />
          <stop offset=".5" stopColor="#8f1729" />
          <stop offset="1" stopColor="#4a0814" />
        </linearGradient>
      </defs>
      {v === "e" && (
        <>
          <path fill={f} d="M4 30V15C4 8.4 9.4 3 16 3s12 5.4 12 12v15h-6.5V15.5a5.5 5.5 0 0 0-11 0V30Z" />
          <path fill={f} d="M10.8 30a5.2 5.2 0 0 1 10.4 0Z" />
        </>
      )}
      {v === "f" && (
        <path fill={f} d="M3 27.5V22a2 2 0 0 1 2-2h5.5v-5.5a2 2 0 0 1 2-2H18V7a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v20.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      )}
      {v === "g" && (
        <>
          <mask id={`${id}m`}>
            {PETALE.map((p) => <circle key={`${p.cx}-${p.cy}`} cx={p.cx} cy={p.cy} r="5.6" fill="#fff" />)}
            <circle cx="16" cy="16" r="9" fill="#fff" />
            <circle cx="16" cy="16" r="3.6" fill="#000" />
          </mask>
          <rect width="32" height="32" fill={f} mask={`url(#${id}m)`} />
        </>
      )}
      {v === "h" && (
        <>
          <path fill={f} d="M3 8a5 5 0 0 1 5-5h21v10.5H13.5V29H8a5 5 0 0 1-5-5Z" />
          <path fill="#d9566b" d="M16 16h13v8a5 5 0 0 1-5 5h-8Z" />
        </>
      )}
    </svg>
  );
}

/** Logo-ul (semnul + numele). `mare` = în subsol, ca să se vadă forma. */
export function Logo({ mare = false }: { mare?: boolean }) {
  return (
    <span className={mare ? "lg lg-mare" : "lg"}>
      <span className="lg-v lg-a"><i className="lg-masca" aria-hidden="true" />buildwithac</span>
      {(["e", "f", "g", "h"] as const).map((v) => (
        <span key={v} className={`lg-v lg-${v}`}><Semn v={v} />buildwithac</span>
      ))}
    </span>
  );
}

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("logo");
  return m === "e" || m === "f" || m === "g" || m === "h" ? m : "a";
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
