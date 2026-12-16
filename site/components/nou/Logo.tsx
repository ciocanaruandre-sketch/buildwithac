"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

// Doar cât alegem (2026-12-17): variantele de logo pe paginile noi, `?logo=a|h|i|j|k|l|m|n`.
// Toate stau în pagină, iar html[data-logo] o arată doar pe cea aleasă (bara de sus și subsolul se schimbă împreună).
// A „Vișiniul” (literele rotunde de acum, în vișiniu) · H „Piesele” (L-ul care cuprinde pătratul: „build with”, construim împreună).
// Andrei a ales ideea H; restul sunt variații pe ea, desenate de noi (logo-ul SimplifyWeb e o buclă din linie, deci aici doar forme pline):
// I „Puzzle” (pătratul intră cu două urechi în L) · J „Cârligele” (două piese la fel, întoarse) · K „Așezarea” (pătratul abia se așază)
// L „C-ul” (piesa mare e un C, de la AC) · M „Treapta” (pătratul tăiat în două pe o linie în trepte) · N „Miezul” (două cârlige în jurul unui pătrat mic: noi și tu, în jurul afacerii).
type V = "a" | "h" | "i" | "j" | "k" | "l" | "m" | "n";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Vișiniul" },
  { id: "h", nume: "Piesele" },
  { id: "i", nume: "Puzzle" },
  { id: "j", nume: "Cârligele" },
  { id: "k", nume: "Așezarea" },
  { id: "l", nume: "C-ul" },
  { id: "m", nume: "Treapta" },
  { id: "n", nume: "Miezul" },
];
const SEMNE = ["h", "i", "j", "k", "l", "m", "n"] as const;
type S = (typeof SEMNE)[number];

const DESCHIS = "#d9566b";
const L_MARE = "M3 8a5 5 0 0 1 5-5h21v10.5H13.5V29H8a5 5 0 0 1-5-5Z";
const PATRAT = "M16 16h13v8a5 5 0 0 1-5 5h-8Z";
const CARLIG_1 = "M3 8a5 5 0 0 1 5-5h11v7.5h-8.5V29H8a5 5 0 0 1-5-5Z";
const CARLIG_2 = "M29 24a5 5 0 0 1-5 5H13v-7.5h8.5V3H24a5 5 0 0 1 5 5Z";

/** Un semn nou, în gradientul vișiniu. */
function Semn({ v }: { v: S }) {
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
      {v === "h" && (
        <>
          <path fill={f} d={L_MARE} />
          <path fill={DESCHIS} d={PATRAT} />
        </>
      )}
      {v === "i" && (
        <>
          <mask id={`${id}m`}>
            <path fill="#fff" d={L_MARE} />
            <circle cx="22.5" cy="13.6" r="4.9" fill="#000" />
            <circle cx="13.6" cy="22.5" r="4.9" fill="#000" />
          </mask>
          <rect width="32" height="32" fill={f} mask={`url(#${id}m)`} />
          <path fill={DESCHIS} d={PATRAT} />
          <circle cx="22.5" cy="13.6" r="2.4" fill={DESCHIS} />
          <rect x="20.9" y="13.6" width="3.2" height="3" fill={DESCHIS} />
          <circle cx="13.6" cy="22.5" r="2.4" fill={DESCHIS} />
          <rect x="13.6" y="20.9" width="3" height="3.2" fill={DESCHIS} />
        </>
      )}
      {v === "j" && (
        <>
          <path fill={f} d={CARLIG_1} />
          <path fill={DESCHIS} d={CARLIG_2} />
        </>
      )}
      {v === "k" && (
        <>
          <path fill={f} d={L_MARE} />
          <path fill={DESCHIS} d={PATRAT} transform="translate(.4 .4) rotate(-8 22.5 22.5) translate(22.5 22.5) scale(.9) translate(-22.5 -22.5)" />
        </>
      )}
      {v === "l" && (
        <>
          <path fill={f} d="M8 3h21v6H9v14h20v6H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z" />
          <rect fill={DESCHIS} x="11.5" y="11.5" width="9" height="9" rx="1.8" />
        </>
      )}
      {v === "m" && (
        <>
          <path fill={f} d="M3 8a5 5 0 0 1 5-5h21v9.5h-8.5V21H12v8H8a5 5 0 0 1-5-5Z" />
          <path fill={DESCHIS} d="M14.5 29v-5.5H23V15h6v9a5 5 0 0 1-5 5Z" />
        </>
      )}
      {v === "n" && (
        <>
          <path fill={f} d={CARLIG_1} />
          <path fill={DESCHIS} d={CARLIG_2} />
          <rect fill={f} x="13" y="13" width="6" height="6" rx="1.4" />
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
      {SEMNE.map((v) => (
        <span key={v} className={`lg-v lg-${v}`}><Semn v={v} />buildwithac</span>
      ))}
    </span>
  );
}

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("logo");
  return (SEMNE as readonly string[]).includes(m ?? "") ? (m as S) : "a";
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
