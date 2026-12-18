"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Titlu } from "@/lib/ghiduri";

// Pagina unui ghid pentru firme: varianta B „Cuprinsul lateral” (aleasă de Andrei pe 2026-12-17; A „Articolul” și C „Fișa” șterse).
// Pe ecran lat, cuprinsul și cardul serviciului stau lipite în dreapta, iar titlul la care ai ajuns se aprinde;
// pe telefon, cuprinsul vine sub răspunsul scurt, iar jos e bara cu prețul.

/** Titlul ## care e acum în ecran. */
function useTitluCurent(cuprins: Titlu[]) {
  const [curent, setCurent] = useState<string | null>(null);
  useEffect(() => {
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
  }, [cuprins]);
  return curent;
}

export function PaginaGhid(p: {
  cuprins: Titlu[];
  /** firimiturile, categoria, h1 și rândul cu autorul */
  cap: ReactNode;
  raspuns: string;
  corp: ReactNode;
  /** cardul serviciului, mic (pentru coloana din dreapta) */
  serviciuMic?: ReactNode;
  /** bara de jos cu prețul, pe telefon */
  bara?: ReactNode;
  /** după text: serviciul, întrebările, sursele, „Citește mai departe” */
  dupa?: ReactNode;
  /** titlul cuprinsului; altul pe pagina de confidențialitate */
  titluCuprins?: string;
}) {
  const curent = useTitluCurent(p.cuprins);
  const titluCuprins = p.titluCuprins ?? "În acest ghid";
  return (
    <div className="gp">
      <div className="n-w gp-grila">
        <header className="gp-cap">{p.cap}</header>
        <div className="gp-raspuns">
          <p className="gp-raspuns-et">Pe scurt</p>
          <p>{p.raspuns}</p>
        </div>
        <aside className="gp-lateral">
          <div className="gp-lateral-in">
            <nav className="gp-cuprins" aria-label={titluCuprins}>
              <p className="gp-cuprins-titlu">{titluCuprins}</p>
              <ol>
                {p.cuprins.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} aria-current={curent === t.id ? "location" : undefined}>
                      <span className="gp-cuprins-nr">{String(i + 1).padStart(2, "0")}</span>
                      {t.titlu}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {p.serviciuMic && <div className="gp-lateral-serviciu">{p.serviciuMic}</div>}
          </div>
        </aside>
        <article className="gp-text">{p.corp}</article>
        {p.dupa && <div className="gp-dupa">{p.dupa}</div>}
        {p.bara}
      </div>
    </div>
  );
}
