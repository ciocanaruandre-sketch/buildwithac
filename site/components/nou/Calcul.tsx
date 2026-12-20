"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calcul, LIMITE, textCalcul, type Intrari } from "@/lib/calculator";
import { cuDe, mii } from "@/lib/numere";

// Calculatorul de pe /nou (varianta B, aleasă de Andrei pe 2026-12-16): cursoarele, apoi panoul vișiniu
// cu suma mare care urcă lin și barele pe fiecare câștig. Socoteala prudentă e cea din lib/calculator.ts.

type Camp = keyof Intrari;
const CURSOARE: { camp: Camp; eticheta: string; arata: (n: number) => string }[] = [
  { camp: "cereri", eticheta: "Cereri pe săptămână la care răspunzi târziu sau deloc", arata: String },
  { camp: "programari", eticheta: "Programări pe săptămână la care nu vine nimeni", arata: String },
  { camp: "leiPeClient", eticheta: "Cât aduce un client", arata: (n) => `${mii(n)} lei` },
  { camp: "minute", eticheta: "Minute pe zi cu munca repetată", arata: (n) => `${n} min` },
];
const LA_INCEPUT = Object.fromEntries(Object.entries(LIMITE).map(([k, l]) => [k, l.start])) as Intrari;

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Suma urcă sau coboară lin până la valoarea nouă (o jumătate de secundă). */
function useNumarLin(tinta: number) {
  const [n, setN] = useState(tinta);
  const acum = useRef(tinta);
  useEffect(() => {
    const de = acum.current;
    const start = performance.now();
    const durata = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500;
    let id = 0;
    const pas = (t: number) => {
      const p = durata ? Math.min(1, (t - start) / durata) : 1;
      const v = Math.round((de + (tinta - de) * (1 - (1 - p) ** 3)) / 10) * 10;
      acum.current = p === 1 ? tinta : v;
      setN(acum.current);
      if (p < 1) id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(id);
  }, [tinta]);
  return n;
}

export function Calcul() {
  const [v, setV] = useState(LA_INCEPUT);
  const { dinCereri, dinProgramari, leiPeLuna, zile } = calcul(v);
  const zileText = cuDe(zile, "zi", "zile");
  const lin = useNumarLin(leiPeLuna);
  const max = Math.max(dinCereri, dinProgramari, 1);
  const subtitlu = leiPeLuna ? `pe lună${zile ? `, plus ${zileText} pe an pentru tine` : ""}` : "pe an pentru tine";

  const trimite = () => {
    window.dispatchEvent(new CustomEvent("contact:serviciu", { detail: "automatizari" }));
    window.dispatchEvent(new CustomEvent("contact:calcul", { detail: textCalcul(v) }));
  };

  return (
    <section className="n-sectiune cl-sectiune" id="calculator">
      <div className="n-w">
        <h2 className="n-cap"><span>Cât poți câștiga dacă nu mai faci totul</span> <span className="n-gri"><em>manual?</em></span></h2>
        <div className="cl">
          <div className="cl-cursoare">
            {CURSOARE.map(({ camp, eticheta, arata }) => {
              const l = LIMITE[camp];
              return (
                <label key={camp} className="cl-cursor">
                  <span className="cl-cursor-sus"><span>{eticheta}</span><b aria-hidden="true">{arata(v[camp])}</b></span>
                  <input type="range" min={l.min} max={l.max} step={l.pas} value={v[camp]} aria-label={eticheta} aria-valuetext={arata(v[camp])}
                    style={{ "--p": `${((v[camp] - l.min) / (l.max - l.min)) * 100}%` } as CSSProperties}
                    onChange={(e) => setV((x) => ({ ...x, [camp]: Number(e.target.value) }))} />
                </label>
              );
            })}
          </div>
          <div className="cl-panou">
            <output className="cl-total">
              {!leiPeLuna && !zile ? (
                <span>Mută un cursor ca să vezi cât poți câștiga.</span>
              ) : (
                <><small>Poți câștiga până la</small><strong>{leiPeLuna ? `+${mii(lin)} lei` : `+${zileText}`}</strong><span>{subtitlu}</span></>
              )}
            </output>
            <ul className="cl-bare">
              <li><span>1 din 10 cereri recuperată</span><b>+{mii(dinCereri)} lei</b><i style={{ "--l": `${(dinCereri / max) * 100}%` } as CSSProperties} /></li>
              <li><span>1 din 4 neprezentări evitată</span><b>+{mii(dinProgramari)} lei</b><i style={{ "--l": `${(dinProgramari / max) * 100}%` } as CSSProperties} /></li>
              <li><span>Jumătate din munca repetată</span><b>{zileText} / an</b></li>
            </ul>
            <p className="cl-nota">Estimare prudentă, nu o promisiune. Costul automatizării nu e scăzut din sumă.</p>
            <a className="n-btn n-btn-primar cl-buton" href="#formular" onClick={trimite}>Cere analiza gratuită <Sageata /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
