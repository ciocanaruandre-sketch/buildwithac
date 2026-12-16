"use client";

import { useState, useSyncExternalStore } from "react";

// Lista ghidurilor pentru firme (ciornă, 2026-12-17): 3 variante cu comutator (?v=a|b|c), aceleași date.
// A „Cuprinsul”: categoriile una sub alta, rânduri ca lista de servicii; B „Coloanele”: carduri text pe coloane;
// C „Filele”: file cu categoriile, lipite sus, care filtrează lista.
const VARIANTE = [
  { id: "a", nume: "Cuprinsul" },
  { id: "b", nume: "Coloanele" },
  { id: "c", nume: "Filele" },
] as const;
type V = (typeof VARIANTE)[number]["id"];

export type GhidInLista = { slug: string; titlu: string; descriere: string; minute: number };
export type Grupa = { categorie: string; ghiduri: GhidInLista[] };

const faraAbonare = () => () => {};
const dinAdresa = (): V => {
  const v = new URLSearchParams(location.search).get("v");
  return VARIANTE.some((x) => x.id === v) ? (v as V) : "a";
};

const href = (slug: string) => `/nou/ghiduri/${slug}`;

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Minute = ({ n }: { n: number }) => <span className="gl-min">{n} min de citit</span>;

function Randuri({ ghiduri }: { ghiduri: GhidInLista[] }) {
  return (
    <ul>
      {ghiduri.map((g) => (
        <li key={g.slug}>
          <a className="gl-rand" href={href(g.slug)}>
            <h3>{g.titlu}</h3>
            <p>{g.descriere}</p>
            <Minute n={g.minute} />
            <Sageata />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Lista({ grupe }: { grupe: Grupa[] }) {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;
  /** fila aleasă la varianta C; null = „Toate” */
  const [fila, setFila] = useState<string | null>(null);

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("v", id);
    history.replaceState(history.state, "", u);
  };

  const vizibile = v === "c" && fila ? grupe.filter((g) => g.categorie === fila) : grupe;

  return (
    <div className={`gl gl-${v}`} data-v={v}>
      <div className="gl-comutator" role="group" aria-label="Varianta listei de ghiduri">
        <span>Lista</span>
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
            {x.id.toUpperCase()} {x.nume}
          </button>
        ))}
      </div>

      {v === "c" && (
        <div className="gl-file" role="group" aria-label="Categorii">
          <button type="button" aria-pressed={fila === null} onClick={() => setFila(null)}>Toate</button>
          {grupe.map((g) => (
            <button key={g.categorie} type="button" aria-pressed={fila === g.categorie} onClick={() => setFila(g.categorie)}>
              {g.categorie}
            </button>
          ))}
        </div>
      )}

      {v === "a" && (
        <div className="n-lista gl-cuprins">
          {grupe.map((g) => (
            <section key={g.categorie} className="n-grupa" data-categorie={g.categorie}>
              <h2 className="n-grupa-nume">{g.categorie}</h2>
              <Randuri ghiduri={g.ghiduri} />
            </section>
          ))}
        </div>
      )}

      {v === "b" && (
        <div className="gl-coloane">
          {grupe.map((g) => (
            <section key={g.categorie} className="gl-coloana" data-categorie={g.categorie}>
              <h2><span>{g.categorie}</span> <b>{g.ghiduri.length}</b></h2>
              <ul>
                {g.ghiduri.map((x) => (
                  <li key={x.slug}>
                    <a className="gl-card" href={href(x.slug)}>
                      <h3>{x.titlu}</h3>
                      <p>{x.descriere}</p>
                      <span className="gl-card-jos"><Minute n={x.minute} /><Sageata /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {v === "c" && (
        <div className="gl-filtrate">
          {vizibile.map((g) => (
            <section key={g.categorie} className="gl-sectiune" data-categorie={g.categorie}>
              <h2>{g.categorie}</h2>
              <Randuri ghiduri={g.ghiduri} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
