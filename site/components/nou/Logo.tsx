"use client";

import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from "react";

// Doar cât alegem (2026-12-17): variantele de logo pe paginile noi, `?logo=<id>`; butonul „Toate” deschide planșa cu toate.
// Bara de sus și subsolul arată aceeași variantă (o regulă <style> scrisă de comutator).
// A „Vișiniul” = literele rotunde de acum, în vișiniu. H „Piesele” = L-ul care cuprinde pătratul („build with”: construim împreună);
// Andrei a ales ideea H, restul sunt variații pe ea, desenate de noi (logo-ul SimplifyWeb e o buclă din linie, deci aici doar forme pline).
// Runda a doua (cerută: „vreo 5 în stilul K, N și J”): K1–K5, N1–N5, J1–J5. Pe toate le păstrăm până alege.

const DESCHIS = "#d9566b";
const MEDIU = "#b0243a";
const INCHIS = "#5e0d1c";
const L_MARE = "M3 8a5 5 0 0 1 5-5h21v10.5H13.5V29H8a5 5 0 0 1-5-5Z";
const PATRAT = "M16 16h13v8a5 5 0 0 1-5 5h-8Z";
/** Cârligul: brațul de sus + piciorul din stânga; al doilea e același, întors cu 180°. Golul din mijloc: 10.5–21.5. */
const CARLIG = "M3 8a5 5 0 0 1 5-5h11v7.5h-8.5V29H8a5 5 0 0 1-5-5Z";
/** Cârligul subțire (6): golul din mijloc 9–23. */
const CARLIG_SUBTIRE = "M3 8a5 5 0 0 1 5-5h12.5v6H9V29H8a5 5 0 0 1-5-5Z";
/** Cârligul moale: și colțurile dinăuntru rotunjite. */
const CARLIG_MOALE = "M3 8a5 5 0 0 1 5-5h9a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2h-4a2.5 2.5 0 0 0-2.5 2.5V27a2 2 0 0 1-2 2H8a5 5 0 0 1-5-5Z";
const INTORS = "rotate(180 16 16)";
const centru = (unghi: number, s: number, x = 22.5, y = 22.5) =>
  `translate(${x} ${y}) rotate(${unghi}) scale(${s}) translate(${-x} ${-y})`;

type Desen = (f: string, id: string) => ReactNode;
type Varianta = { id: string; nume: string; grup: string; desen?: Desen };

const VARIANTE: Varianta[] = [
  { id: "a", nume: "Vișiniul", grup: "De acum" },
  { id: "h", nume: "Piesele", grup: "Runda 1", desen: (f) => <><path fill={f} d={L_MARE} /><path fill={DESCHIS} d={PATRAT} /></> },
  {
    id: "i", nume: "Puzzle", grup: "Runda 1",
    desen: (f, id) => (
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
    ),
  },
  { id: "j", nume: "Cârligele", grup: "Runda 1", desen: (f) => <><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /></> },
  { id: "k", nume: "Așezarea", grup: "Runda 1", desen: (f) => <><path fill={f} d={L_MARE} /><path fill={DESCHIS} d={PATRAT} transform={`translate(.4 .4) ${centru(-8, 0.9)}`} /></> },
  {
    id: "l", nume: "C-ul", grup: "Runda 1",
    desen: (f) => <><path fill={f} d="M8 3h21v6H9v14h20v6H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z" /><rect fill={DESCHIS} x="11.5" y="11.5" width="9" height="9" rx="1.8" /></>,
  },
  {
    id: "m", nume: "Treapta", grup: "Runda 1",
    desen: (f) => <><path fill={f} d="M3 8a5 5 0 0 1 5-5h21v9.5h-8.5V21H12v8H8a5 5 0 0 1-5-5Z" /><path fill={DESCHIS} d="M14.5 29v-5.5H23V15h6v9a5 5 0 0 1-5 5Z" /></>,
  },
  {
    id: "n", nume: "Miezul", grup: "Runda 1",
    desen: (f) => <><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /><rect fill={f} x="13" y="13" width="6" height="6" rx="1.4" /></>,
  },

  // ---- în stilul K: o piesă care abia se așază ----
  { id: "k1", nume: "Spre dreapta", grup: "Stilul K", desen: (f) => <><path fill={f} d={L_MARE} /><path fill={DESCHIS} d={PATRAT} transform={centru(8, 0.9)} /></> },
  { id: "k2", nume: "Alunecarea", grup: "Stilul K", desen: (f) => <><path fill={f} d={L_MARE} /><path fill={DESCHIS} d={PATRAT} transform="translate(1.6 1.6)" /></> },
  { id: "k3", nume: "Piesa mică", grup: "Stilul K", desen: (f) => <><path fill={f} d={L_MARE} /><path fill={DESCHIS} d={PATRAT} transform={centru(-14, 0.78)} /></> },
  {
    id: "k4", nume: "Cârligul înclinat", grup: "Stilul K",
    desen: (f) => <><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={`${centru(-6, 0.9, 16, 16)} ${INTORS}`} /></>,
  },
  {
    id: "k5", nume: "Romboul", grup: "Stilul K",
    desen: (f) => <><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /><rect fill={f} x="13.6" y="13.6" width="4.8" height="4.8" rx="1" transform="rotate(45 16 16)" /></>,
  },

  // ---- în stilul N: două cârlige în jurul unui miez ----
  { id: "n1", nume: "Punctul", grup: "Stilul N", desen: (f) => <><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /><circle fill={f} cx="16" cy="16" r="3.3" /></> },
  {
    id: "n2", nume: "Doi vișinii", grup: "Stilul N",
    desen: (f) => <><path fill={f} d={CARLIG} /><path fill={INCHIS} d={CARLIG} transform={INTORS} /><rect fill={DESCHIS} x="13" y="13" width="6" height="6" rx="1.4" /></>,
  },
  {
    id: "n3", nume: "Miezul mare", grup: "Stilul N",
    desen: (f) => <><path fill={f} d={CARLIG_SUBTIRE} /><path fill={DESCHIS} d={CARLIG_SUBTIRE} transform={INTORS} /><rect fill={f} x="11.5" y="11.5" width="9" height="9" rx="2" /></>,
  },
  {
    id: "n4", nume: "Trei tonuri", grup: "Stilul N",
    desen: (f) => <><path fill={f} d={CARLIG} /><path fill={MEDIU} d={CARLIG} transform={INTORS} /><rect fill={DESCHIS} x="13" y="13" width="6" height="6" rx="1.4" /></>,
  },
  {
    id: "n5", nume: "Moale", grup: "Stilul N",
    desen: (f) => <><path fill={f} d={CARLIG_MOALE} /><path fill={DESCHIS} d={CARLIG_MOALE} transform={INTORS} /><rect fill={f} x="13" y="13" width="6" height="6" rx="2.6" /></>,
  },

  // ---- în stilul J: două piese care se prind una de alta ----
  { id: "j1", nume: "Pe verticală", grup: "Stilul J", desen: (f) => <g transform="rotate(90 16 16)"><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /></g> },
  { id: "j2", nume: "Moale", grup: "Stilul J", desen: (f) => <><path fill={f} d={CARLIG_MOALE} /><path fill={DESCHIS} d={CARLIG_MOALE} transform={INTORS} /></> },
  { id: "j3", nume: "Sobru", grup: "Stilul J", desen: (f) => <><path fill={f} d={CARLIG} /><path fill={MEDIU} d={CARLIG} transform={INTORS} /></> },
  {
    id: "j4", nume: "Morișca", grup: "Stilul J",
    desen: (f, id) => (
      <>
        <clipPath id={`${id}c`}><rect x="3" y="3" width="26" height="26" rx="5" /></clipPath>
        <g clipPath={`url(#${id}c)`}>
          <rect fill={f} x="3" y="3" width="16" height="7.5" />
          <rect fill={DESCHIS} x="21.5" y="3" width="7.5" height="16" />
          <rect fill={f} x="13" y="21.5" width="16" height="7.5" />
          <rect fill={DESCHIS} x="3" y="13" width="7.5" height="16" />
        </g>
      </>
    ),
  },
  { id: "j5", nume: "Diagonala", grup: "Stilul J", desen: (f) => <g transform={centru(45, 0.74, 16, 16)}><path fill={f} d={CARLIG} /><path fill={DESCHIS} d={CARLIG} transform={INTORS} /></g> },
];
const IDURI = VARIANTE.map((v) => v.id);

/** Un semn nou, în gradientul vișiniu. */
function Semn({ desen }: { desen: Desen }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="lg-semn" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#c23a4e" />
          <stop offset=".5" stopColor="#8f1729" />
          <stop offset="1" stopColor="#4a0814" />
        </linearGradient>
      </defs>
      {desen(`url(#${id})`, id)}
    </svg>
  );
}

function SemnSau({ v }: { v: Varianta }) {
  return v.desen ? <Semn desen={v.desen} /> : <i className="lg-masca" aria-hidden="true" />;
}

/** Logo-ul (semnul + numele). `mare` = în subsol, ca să se vadă forma. */
export function Logo({ mare = false }: { mare?: boolean }) {
  return (
    <span className={mare ? "lg lg-mare" : "lg"}>
      {VARIANTE.map((v) => (
        <span key={v.id} className={`lg-v lg-${v.id}`}><SemnSau v={v} />buildwithac</span>
      ))}
    </span>
  );
}

function dinAdresa(): string {
  const m = new URLSearchParams(location.search).get("logo") ?? "";
  return IDURI.includes(m) ? m : "a";
}
const faraAbonare = () => () => {};

export function ComutatorLogo() {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a");
  const [ales, setAles] = useState<string | null>(null);
  const [plansa, setPlansa] = useState(false);
  const v = ales ?? initial;

  useEffect(() => {
    if (!plansa) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPlansa(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [plansa]);

  const alege = (id: string) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("logo", id);
    history.replaceState(null, "", u);
  };

  return (
    <>
      <style>{`.lg .lg-${v} { display: inline-flex; }`}</style>
      <div className="lg-comutator" role="group" aria-label="Varianta logo-ului">
        <button type="button" className="lg-toate" aria-expanded={plansa} onClick={() => setPlansa((p) => !p)}>Toate</button>
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} title={x.nume} onClick={() => alege(x.id)}>
            {x.id.toUpperCase()}
          </button>
        ))}
      </div>
      {plansa && (
        <div className="lg-plansa" role="dialog" aria-label="Toate variantele de logo" onClick={() => setPlansa(false)}>
          <div className="lg-plansa-in" onClick={(e) => e.stopPropagation()}>
            <div className="lg-plansa-cap">
              <b>Toate variantele</b>
              <button type="button" onClick={() => setPlansa(false)}>Închide</button>
            </div>
            {[...new Set(VARIANTE.map((x) => x.grup))].map((g) => (
              <div key={g}>
                <p className="lg-plansa-grup">{g}</p>
                <div className="lg-plansa-grila">
                  {VARIANTE.filter((x) => x.grup === g).map((x) => (
                    <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => { alege(x.id); setPlansa(false); }}>
                      <span className="lg lg-plansa-semn"><SemnSau v={x} /></span>
                      <span className="lg lg-plansa-mic"><SemnSau v={x} /></span>
                      <small><b>{x.id.toUpperCase()}</b> {x.nume}</small>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
