"use client";

import { useState } from "react";

// Lista ghidurilor pentru firme: varianta C „Filele” (aleasă de Andrei pe 2026-12-17; A „Cuprinsul” și B „Coloanele” șterse).
// Sus, file cu categoriile, lipite la derulare; „Toate” arată toate categoriile, una sub alta.

export type GhidInLista = { slug: string; titlu: string; descriere: string; minute: number };
export type Grupa = { categorie: string; ghiduri: GhidInLista[] };

const href = (slug: string) => `/nou/ghiduri/${slug}`;

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Lista({ grupe }: { grupe: Grupa[] }) {
  /** fila aleasă; null = „Toate” */
  const [fila, setFila] = useState<string | null>(null);
  const vizibile = fila ? grupe.filter((g) => g.categorie === fila) : grupe;

  return (
    <div className="gl">
      <div className="gl-file" role="group" aria-label="Categorii">
        <button type="button" aria-pressed={fila === null} onClick={() => setFila(null)}>Toate</button>
        {grupe.map((g) => (
          <button key={g.categorie} type="button" aria-pressed={fila === g.categorie} onClick={() => setFila(g.categorie)}>
            {g.categorie}
          </button>
        ))}
      </div>

      <div className="gl-filtrate">
        {vizibile.map((g) => (
          <section key={g.categorie} className="gl-sectiune" data-categorie={g.categorie}>
            <h2>{g.categorie}</h2>
            <ul>
              {g.ghiduri.map((x) => (
                <li key={x.slug}>
                  <a className="gl-rand" href={href(x.slug)}>
                    <h3>{x.titlu}</h3>
                    <p>{x.descriere}</p>
                    <span className="gl-min">{x.minute} min de citit</span>
                    <Sageata />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
