"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calcul, LIMITE, textCalcul, type Intrari } from "@/lib/calculator";
import { cuDe, mii } from "@/lib/numere";
import { useVarianta } from "./Variante";

// Calculatorul de pe /nou: aceeași socoteală prudentă ca pe homepage (lib/calculator.ts), alt aspect.
// Variantele: a = bonul de casă; b = panoul vișiniu cu suma mare; c = foaia „ce pierzi azi → ce recuperezi”.

type Camp = keyof Intrari;
const CURSOARE: { camp: Camp; eticheta: string; arata: (n: number) => string }[] = [
  { camp: "cereri", eticheta: "Cereri pe săptămână la care răspunzi târziu sau deloc", arata: String },
  { camp: "programari", eticheta: "Programări pe săptămână la care nu vine nimeni", arata: String },
  { camp: "leiPeClient", eticheta: "Cât aduce un client", arata: (n) => `${mii(n)} lei` },
  { camp: "minute", eticheta: "Minute pe zi cu munca repetată", arata: (n) => `${n} min` },
];
const LA_INCEPUT = Object.fromEntries(Object.entries(LIMITE).map(([k, l]) => [k, l.start])) as Intrari;
const NOTA = "Estimare prudentă, nu o promisiune. Costul automatizării nu e scăzut din sumă.";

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

function Cursor({ camp, eticheta, arata, v, schimba, dreapta }: (typeof CURSOARE)[number] & { v: Intrari; schimba: (c: Camp, n: number) => void; dreapta?: React.ReactNode }) {
  const l = LIMITE[camp];
  return (
    <label className="cl-cursor">
      <span className="cl-cursor-sus"><span>{eticheta}</span><b aria-hidden="true">{arata(v[camp])}</b></span>
      <input type="range" min={l.min} max={l.max} step={l.pas} value={v[camp]} aria-label={eticheta} aria-valuetext={arata(v[camp])}
        style={{ "--p": `${((v[camp] - l.min) / (l.max - l.min)) * 100}%` } as CSSProperties}
        onChange={(e) => schimba(camp, Number(e.target.value))} />
      {dreapta}
    </label>
  );
}

export function Calcul() {
  const varianta = useVarianta("calc");
  const [v, setV] = useState(LA_INCEPUT);
  const { dinCereri, dinProgramari, leiPeLuna, zile } = calcul(v);
  const zileText = cuDe(zile, "zi", "zile");
  const schimba = (c: Camp, n: number) => setV((x) => ({ ...x, [c]: n }));
  const lin = useNumarLin(leiPeLuna);

  const trimite = () => {
    window.dispatchEvent(new CustomEvent("contact:serviciu", { detail: "automatizari" }));
    window.dispatchEvent(new CustomEvent("contact:calcul", { detail: textCalcul(v) }));
  };
  const buton = <a className="n-btn n-btn-primar cl-buton" href="#formular" onClick={trimite}>Cere analiza gratuită <Sageata /></a>;
  const subtitlu = leiPeLuna ? `pe lună${zile ? `, plus ${zileText} pe an pentru tine` : ""}` : zile ? "pe an pentru tine" : "";
  const nimic = !leiPeLuna && !zile;
  const total = (lei: number) => (leiPeLuna ? `+${mii(lei)} lei` : `+${zileText}`);

  const cursoare = <div className="cl-cursoare">{CURSOARE.map((c) => <Cursor key={c.camp} {...c} v={v} schimba={schimba} />)}</div>;

  let rezultat: React.ReactNode;
  if (varianta === "a") {
    rezultat = (
      <div className="cl-bon">
        <div className="cl-bon-cap"><b>buildwithac</b><span>estimare prudentă</span></div>
        <div className="cl-bon-randuri">
          {dinCereri > 0 && <p><span>1 din 10 cereri recuperată</span><span>+{mii(dinCereri)} lei</span></p>}
          {dinProgramari > 0 && <p><span>1 din 4 absențe evitată</span><span>+{mii(dinProgramari)} lei</span></p>}
          {zile > 0 && <p><span>Jumătate din munca repetată</span><span>{zileText} / an</span></p>}
        </div>
        <output className="cl-total">
          {nimic ? <span>Mută un cursor ca să vezi cât poți câștiga.</span> : <><small>Poți câștiga până la</small><strong>{total(leiPeLuna)}</strong><span>{subtitlu}</span></>}
        </output>
        <p className="cl-nota">{NOTA}</p>
        {buton}
      </div>
    );
  } else if (varianta === "b") {
    const max = Math.max(dinCereri, dinProgramari, 1);
    rezultat = (
      <div className="cl-panou">
        <output className="cl-total">
          {nimic ? <span>Mută un cursor ca să vezi cât poți câștiga.</span> : <><small>Poți câștiga până la</small><strong>{total(lin)}</strong><span>{subtitlu}</span></>}
        </output>
        <ul className="cl-bare">
          <li><span>1 din 10 cereri recuperată</span><b>+{mii(dinCereri)} lei</b><i style={{ "--l": `${(dinCereri / max) * 100}%` } as CSSProperties} /></li>
          <li><span>1 din 4 absențe evitată</span><b>+{mii(dinProgramari)} lei</b><i style={{ "--l": `${(dinProgramari / max) * 100}%` } as CSSProperties} /></li>
          <li><span>Jumătate din munca repetată</span><b>{zileText} / an</b></li>
        </ul>
        <p className="cl-nota">{NOTA}</p>
        {buton}
      </div>
    );
  } else {
    const castig: Partial<Record<Camp, React.ReactNode>> = {
      cereri: <span className="cl-castig"><small>1 din 10 cereri recuperată</small>+{mii(dinCereri)} lei / lună</span>,
      programari: <span className="cl-castig"><small>1 din 4 absențe evitată</small>+{mii(dinProgramari)} lei / lună</span>,
      leiPeClient: <span className="cl-castig cl-castig-gol"><small>folosit în calcul</small>{mii(v.leiPeClient)} lei</span>,
      minute: <span className="cl-castig"><small>jumătate din timp</small>{zileText} / an</span>,
    };
    rezultat = (
      <div className="cl-foaie">
        <div className="cl-foaie-cap" aria-hidden="true"><span>Ce pierzi azi</span><span>Ce recuperezi</span></div>
        {CURSOARE.map((c) => <Cursor key={c.camp} {...c} v={v} schimba={schimba} dreapta={castig[c.camp]} />)}
        <div className="cl-foaie-jos">
          <output className="cl-total">
            {nimic ? <span>Mută un cursor ca să vezi cât poți câștiga.</span> : <><small>Total, prudent</small><strong>{total(leiPeLuna)}</strong><span>{subtitlu}</span></>}
          </output>
          {buton}
        </div>
        <p className="cl-nota">{NOTA}</p>
      </div>
    );
  }

  return (
    <section className="n-sectiune cl-sectiune" id="calculator">
      <div className="n-w">
        <h2 className="n-cap"><span>Cât poți câștiga dacă nu mai faci totul</span> <span className="n-gri"><em>manual?</em></span></h2>
        <div className={`cl cl-${varianta}`} data-varianta={varianta}>
          {varianta !== "c" && cursoare}
          {rezultat}
        </div>
      </div>
    </section>
  );
}
