import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CONCEPTE, GRUPE } from "../date";
import type { CheieServiciu } from "@/lib/contact";
import { RandServiciu } from "./RandServiciu";
import type { PaginaServiciu } from "./tipuri";

// Bucățile comune ale unei pagini de serviciu. Fiecare variantă (A, B, C) le așază altfel.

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
      {titlu && <Titlu a="Ce primești." b={<>Totul intră în <em>prețul de pornire.</em></>} />}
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
      {titlu && <Titlu a="Ce NU intră." b="Le ofertăm separat, dacă ai nevoie." />}
      <ul className="sv-nu">
        {p.nuIntra.map((x) => <li key={x}><span className="sv-semn"><Minus /></span>{x}</li>)}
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
  return (
    <aside className="sv-bucata sv-simplu">
      <p className="sv-simplu-et">Când îți ajunge ceva mai simplu</p>
      <h3>{p.maiSimplu.titlu}</h3>
      <p>{p.maiSimplu.text}</p>
      <a className="sv-link" href={p.maiSimplu.link}>Întreabă-ne <Sageata /></a>
    </aside>
  );
}

export function Lucrari({ titlu = true }: { titlu?: boolean }) {
  return (
    <div className="sv-bucata">
      {titlu && <Titlu a="Cum arată." b={<>Site-uri-concept făcute de noi, <em>nu clienți inventați.</em></>} />}
      <ul className="sv-lucrari">
        {CONCEPTE.map((c) => (
          <li className="sv-lucrare" key={c.nume}>
            <a href={c.link} target="_blank" rel="noopener">
              <span className="sv-poza"><Image src={c.poza} alt="" fill sizes="(min-width: 900px) 260px, 80vw" /></span>
              <span className="sv-lucrare-text"><span className="sv-concept">Concept</span>{c.nume}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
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

/** Pastila din formular pentru fiecare serviciu (formularul are doar CRM, Site, Automatizări, Altceva). */
const PASTILA: Record<string, CheieServiciu> = {
  "site-de-prezentare": "site",
  "landing-page": "site",
  mentenanta: "site",
  automatizari: "automatizari",
  "asistent-ai": "automatizari",
  crm: "crm",
};

/** Celelalte servicii. Cât nu au pagina lor, duc la formular, cu serviciul lor ales. */
export function AlteServicii({ p }: { p: PaginaServiciu }) {
  const alte = GRUPE.flatMap((g) => g.servicii).filter((s) => s.slug !== p.slug);
  return (
    <div className="sv-bucata">
      <Titlu a="Alte servicii." b="Le poți lua și împreună." />
      <ul className="n-lista sv-alte">
        {alte.map((s) => (
          <li key={s.slug}>
            <RandServiciu cheie={PASTILA[s.slug] ?? "altceva"}>
              <h4>{s.nume}</h4>
              <p>{s.ce}</p>
              <span className="n-pret">{s.pret}</span>
              <Sageata />
            </RandServiciu>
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
      <p className="n-eticheta"><Link href="/nou#servicii">Servicii</Link> · Site-uri</p>
      <h1>{p.nume}<span className="n-gri">, <em>{p.pret}.</em></span></h1>
      <p className="n-lead">{p.fraza}</p>
      {children}
    </header>
  );
}
