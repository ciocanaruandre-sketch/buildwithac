import Image from "next/image";
import type { ReactNode } from "react";
import { GRUPE } from "../date";
import { SimulareAsistent } from "../Automatizari";
import type { PaginaServiciu } from "./tipuri";

// Bucățile unei pagini de serviciu (le așază PaginaDeServiciu).

export function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Bifa() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Minus() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 8h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Titlul unei bucăți: prima parte neagră, a doua gri (ca pe homepage-ul nou). */
export function Titlu({ a, b, id }: { a: string; b?: ReactNode; id?: string }) {
  return <h2 className="sv-h2" id={id}><span>{a}</span>{b && <> <span className="n-gri">{b}</span></>}</h2>;
}

/** Butonul spre formularul de la final. */
export function Cere({ mic = false }: { mic?: boolean }) {
  return <a className={`n-btn n-btn-primar${mic ? " n-btn-mic" : ""}`} href="#formular">Cere analiza gratuită <Sageata /></a>;
}

/** Cifrele „pe scurt”: preț, termen, pagini, garanție. */
export function Cifre({ p, className = "" }: { p: PaginaServiciu; className?: string }) {
  return (
    <dl className={`sv-cifre ${className}`}>
      {p.cifre.map((c) => (
        <div key={c.val}><dt>{c.et}</dt><dd>{c.val}</dd></div>
      ))}
    </dl>
  );
}

export function Primesti({ p, titlu = true }: { p: PaginaServiciu; titlu?: boolean }) {
  return (
    <div className="sv-bucata sv-primesti">
      {titlu && <Titlu a="Ce primești." b={p.primestiNota ?? <>Totul intră în <em>prețul de pornire.</em></>} />}
      <ul className="sv-da">
        {p.primesti.map((x) => (
          <li key={x.titlu}><span className="sv-semn"><Bifa /></span><div><h3>{x.titlu}</h3><p>{x.text}</p></div></li>
        ))}
      </ul>
    </div>
  );
}

export function NuIntra({ p, titlu = true }: { p: PaginaServiciu; titlu?: boolean }) {
  return (
    <div className="sv-bucata sv-nuintra">
      {titlu && <Titlu a={p.nuIntraTitlu?.a ?? "Ce NU intră."} b={p.nuIntraTitlu?.b ?? "Le ofertăm separat, dacă ai nevoie."} />}
      <ul className="sv-nu">
        {p.nuIntra.map((x) => <li key={x}><span className="sv-semn"><Minus /></span>{x}</li>)}
      </ul>
    </div>
  );
}

/** Ceva legat de serviciu, explicat separat (la asistent: recepționerul de la telefon). */
export function Separat({ p }: { p: PaginaServiciu }) {
  const s = p.separat;
  if (!s) return null;
  return (
    <div className="sv-bucata">
      <Titlu a={s.titlu.a} b={s.titlu.b} />
      <ul className="sv-da">
        {s.lista.map((x) => (
          <li key={x.titlu}><span className="sv-semn"><Bifa /></span><div><h3>{x.titlu}</h3><p>{x.text}</p></div></li>
        ))}
      </ul>
    </div>
  );
}

export function Pasi({ p }: { p: PaginaServiciu }) {
  return (
    <div className="sv-bucata">
      <Titlu a="Cum lucrăm." b={<>Fiecare pas are <em>termenul lui.</em></>} />
      <ol className="sv-pasi">
        {p.pasi.map((x, i) => (
          <li key={x.nume}>
            <span className="sv-pas-nr">{String(i + 1).padStart(2, "0")}</span>
            <div><h3>{x.nume} <span className="sv-termen">{x.termen}</span></h3><p>{x.text}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function MaiSimplu({ p }: { p: PaginaServiciu }) {
  const m = p.maiSimplu;
  if (!m) return null;
  return (
    <aside className="sv-bucata sv-simplu">
      <p className="sv-simplu-et">{m.eticheta ?? "Când îți ajunge ceva mai simplu"}</p>
      <h3>{m.titlu}</h3>
      <p>{m.text}</p>
      <a className="sv-link" href={m.link}>{m.linkText ?? "Întreabă-ne"} <Sageata /></a>
    </aside>
  );
}

export function Lucrari({ p }: { p: PaginaServiciu }) {
  const l = p.lucrari;
  if (!l) return null;
  return (
    <div className="sv-bucata">
      <Titlu a={l.titlu.a} b={l.titlu.b} />
      <ul className="sv-lucrari">
        {l.lista.map((c) => {
          const continut = (
            <>
              {/* singură pe rând, poza ia toată lățimea coloanei: îi trebuie o variantă mai mare, altfel se vede neclară */}
              <span className="sv-poza"><Image src={c.poza} alt="" fill sizes={l.lista.length === 1 ? "(min-width: 1024px) 760px, 94vw" : "(min-width: 900px) 260px, 80vw"} /></span>
              <span className="sv-lucrare-text"><span className="sv-concept">{c.eticheta}</span>{c.nume}</span>
            </>
          );
          return (
            <li className="sv-lucrare" key={c.nume}>
              {c.link ? <a href={c.link} target="_blank" rel="noopener">{continut}</a> : <div>{continut}</div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** „Cum arată” cu o simulare, unde n-avem încă lucrări de arătat. */
export function Simulare({ p }: { p: PaginaServiciu }) {
  if (p.simulare !== "asistent") return null;
  return (
    <div className="sv-bucata">
      <Titlu a="Cum arată." b="O simulare, cu o clinică și date inventate." />
      <SimulareAsistent />
    </div>
  );
}

/** Ce n-a hotărât încă Andrei. Doar pe ciornă: se scoate înainte de lansare. */
export function DeHotarat({ p }: { p: PaginaServiciu }) {
  if (!p.deHotarat?.length) return null;
  return (
    <aside className="sv-dehotarat" aria-label="De hotărât">
      <p className="sv-dehotarat-et">De hotărât · doar pe ciornă</p>
      <ul>{p.deHotarat.map((x) => <li key={x}>{x}</li>)}</ul>
    </aside>
  );
}

export function Intrebari({ p }: { p: PaginaServiciu }) {
  return (
    <div className="sv-bucata">
      <Titlu a="Întrebări." b="Cele pe care ni le pun toți." />
      <div className="sv-intrebari">
        {p.intrebari.map((x) => (
          <details key={x.q}>
            <summary>{x.q}<span className="sv-plus" aria-hidden="true" /></summary>
            <p>{x.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Celelalte servicii, fiecare spre pagina lui. */
export function AlteServicii({ p }: { p: PaginaServiciu }) {
  const alte = GRUPE.flatMap((g) => g.servicii).filter((s) => s.slug !== p.slug);
  return (
    <div className="sv-bucata">
      <Titlu a="Alte servicii." />
      <ul className="n-lista sv-alte">
        {alte.map((s) => (
          <li key={s.slug}>
            {/* <a>, nu <Link>: cu Link, Next păstrează pagina veche ascunsă, iar #formular ar apărea de două ori */}
            <a className="n-rand" href={`/nou/servicii/${s.slug}`}>
              <h4>{s.nume}</h4>
              <p>{s.ce}</p>
              <span className="n-pret">{s.pret}</span>
              <Sageata />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Începutul paginii, comun tuturor variantelor. */
export function Cap({ p, children }: { p: PaginaServiciu; children?: ReactNode }) {
  return (
    <header className="sv-cap">
      <p className="n-eticheta"><a href="/nou#servicii">Servicii</a> · {p.grupa}</p>
      <h1>{p.nume}<span className="n-gri">, <em>{p.pret}.</em></span></h1>
      <p className="n-lead">{p.fraza}</p>
      {children}
    </header>
  );
}
