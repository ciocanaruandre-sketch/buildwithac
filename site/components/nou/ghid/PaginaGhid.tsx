"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Titlu } from "@/lib/ghiduri";

// Pagina unui ghid pentru firme (ciornă, 2026-12-17): 3 variante cu comutator (?v=a|b|c), același conținut.
// A „Articolul”: o coloană, cuprinsul ca o casetă pliabilă; B „Cuprinsul lateral”: pe ecran lat cuprinsul și serviciul
// stau lipite alături, titlul curent se aprinde; C „Fișa”: răspunsul scurt într-un panou vișiniu, cuprinsul ca pastile.
const VARIANTE = [
  { id: "a", nume: "Articolul" },
  { id: "b", nume: "Cuprinsul lateral" },
  { id: "c", nume: "Fișa" },
] as const;
type V = (typeof VARIANTE)[number]["id"];

const faraAbonare = () => () => {};
const dinAdresa = (): V => {
  const v = new URLSearchParams(location.search).get("v");
  return VARIANTE.some((x) => x.id === v) ? (v as V) : "a";
};

/** Titlul ## care e acum în ecran (pentru B). */
function useTitluCurent(cuprins: Titlu[], pornit: boolean) {
  const [curent, setCurent] = useState<string | null>(null);
  useEffect(() => {
    if (!pornit) return;
    const titluri = cuprins.map((t) => document.getElementById(t.id)).filter((e): e is HTMLElement => Boolean(e));
    const o = new IntersectionObserver(
      (intrari) => {
        const vazut = intrari.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vazut) setCurent(vazut.target.id);
      },
      { rootMargin: "-90px 0px -60% 0px" },
    );
    titluri.forEach((t) => o.observe(t));
    return () => o.disconnect();
  }, [cuprins, pornit]);
  return curent;
}

function Cuprins({ cuprins, fel, curent }: { cuprins: Titlu[]; fel: "pliabil" | "lista" | "pastile"; curent?: string | null }) {
  const lista = (
    <ol>
      {cuprins.map((t, i) => (
        <li key={t.id}>
          <a href={`#${t.id}`} aria-current={curent === t.id ? "location" : undefined}>
            {fel !== "pastile" && <span className="gp-cuprins-nr">{String(i + 1).padStart(2, "0")}</span>}
            {t.titlu}
          </a>
        </li>
      ))}
    </ol>
  );
  if (fel === "pliabil") {
    return (
      <details className="gp-cuprins gp-cuprins-pliabil">
        <summary>În acest ghid <span>{cuprins.length} părți</span></summary>
        {lista}
      </details>
    );
  }
  return (
    <nav className={`gp-cuprins gp-cuprins-${fel}`} aria-label="În acest ghid">
      <p className="gp-cuprins-titlu">În acest ghid</p>
      {lista}
    </nav>
  );
}

export function PaginaGhid(p: {
  cuprins: Titlu[];
  /** firimiturile, categoria, h1 și rândul cu autorul */
  cap: ReactNode;
  raspuns: string;
  corp: ReactNode;
  /** cardul serviciului, mic (pentru coloana din B) */
  serviciuMic: ReactNode;
  /** bara de jos cu prețul, pe telefon (doar B) */
  bara: ReactNode;
  /** după text: serviciul, întrebările, sursele, „Citește mai departe” */
  dupa: ReactNode;
}) {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;
  const curent = useTitluCurent(p.cuprins, v === "b");

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("v", id);
    history.replaceState(history.state, "", u);
  };

  const raspuns = (
    <div className="gp-raspuns">
      <p className="gp-raspuns-et">Pe scurt</p>
      <p>{p.raspuns}</p>
    </div>
  );

  return (
    <div className={`gp gp-${v}`} data-v={v}>
      <div className="gl-comutator gp-comutator" role="group" aria-label="Varianta paginii unui ghid">
        <span>Ghidul</span>
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
            {x.id.toUpperCase()} {x.nume}
          </button>
        ))}
      </div>

      {v === "a" && (
        <article className="n-w gp-coloana">
          <header className="gp-cap">{p.cap}</header>
          {raspuns}
          <Cuprins cuprins={p.cuprins} fel="pliabil" />
          <div className="gp-text">{p.corp}</div>
          {p.dupa}
        </article>
      )}

      {v === "b" && (
        <div className="n-w gp-grila">
          <header className="gp-cap">{p.cap}</header>
          {raspuns}
          <aside className="gp-lateral">
            <div className="gp-lateral-in">
              <Cuprins cuprins={p.cuprins} fel="lista" curent={curent} />
              <div className="gp-lateral-serviciu">{p.serviciuMic}</div>
            </div>
          </aside>
          <article className="gp-text">{p.corp}</article>
          <div className="gp-dupa">{p.dupa}</div>
          {p.bara}
        </div>
      )}

      {v === "c" && (
        <article className="gp-fisa">
          <div className="n-w">
            <div className="n-panou gp-panou">
              <div className="gp-panou-in">
                <header className="gp-cap">{p.cap}</header>
                {raspuns}
              </div>
            </div>
            <Cuprins cuprins={p.cuprins} fel="pastile" />
          </div>
          <div className="n-w gp-coloana">
            <div className="gp-text">{p.corp}</div>
            {p.dupa}
          </div>
        </article>
      )}
    </div>
  );
}
