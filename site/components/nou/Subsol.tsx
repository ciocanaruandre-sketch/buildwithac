"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { EVENIMENT_SETARI } from "@/lib/acord";
import { SITE } from "@/lib/config";
import { GRUPE } from "./date";
import { Logo, Semn } from "./Logo";
import "./subsol.css";

// Subsolul site-ului nou. Doar cât alegem (2026-12-18): 3 variante cu aceleași informații, `?subsol=a|b|c`.
// A „Antetul” (luminos, pe coloane) · B „Telefonul” (închis, cu numărul uriaș) · C „Cartea de vizită” (datele firmei pe cartonaș).
// Datele firmei: Legea 365/2002, art. 5. Pictograma SAL: Ordinul ANPC 449/2022, modificat prin Ordinul 270/2026 (fără SOL).
// Despre TVA nu scrie nimic aici: hotărârea lui Andrei (2026-12-18), apare doar în oferta scrisă.
type V = "a" | "b" | "c";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Antetul" },
  { id: "b", nume: "Telefonul" },
  { id: "c", nume: "Cartea" },
];

const PAGINI = [
  { href: "/nou#cum-lucram", nume: "Cum lucrăm" },
  { href: "/nou#portofoliu", nume: "Portofoliu" },
  { href: "/nou#cine-suntem", nume: "Cine suntem" },
  { href: "/nou/ghiduri", nume: "Ghiduri" },
];
const SERVICII = GRUPE.flatMap((g) => g.servicii);
const { telefon, firma } = SITE;

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("subsol");
  return m === "b" || m === "c" ? m : "a";
}
const faraAbonare = () => () => {};

function Servicii() {
  return (
    <nav className="sb-servicii" aria-label="Servicii">
      <p className="sb-cap">Servicii</p>
      <ul>{SERVICII.map((s) => <li key={s.slug}><a href={`/nou/servicii/${s.slug}`}>{s.nume}</a></li>)}</ul>
    </nav>
  );
}

function Pagini() {
  return (
    <nav className="sb-pagini" aria-label="Restul site-ului">
      <p className="sb-cap">Despre noi</p>
      <ul>{PAGINI.map((p) => <li key={p.href}><a href={p.href}>{p.nume}</a></li>)}</ul>
    </nav>
  );
}

function Telefon() {
  return <a className="sb-tel" href={`tel:${telefon.numar}`}>{telefon.afisat}</a>;
}

function Contact({ cuTelefon = true }: { cuTelefon?: boolean }) {
  return (
    <ul className="sb-contact">
      {cuTelefon && <li><Telefon /></li>}
      <li><a href={telefon.whatsapp} target="_blank" rel="noopener"><i aria-hidden="true" />WhatsApp</a></li>
      <li><a href={`mailto:${SITE.emailContact}`}>{SITE.emailContact}</a></li>
    </ul>
  );
}

function Retele() {
  return (
    <ul className="sb-retele">
      <li>
        <a href={SITE.instagram.url} target="_blank" rel="noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".9" fill="currentColor" stroke="none" /></svg>
        </a>
      </li>
      <li>
        <a href={SITE.tiktok.url} target="_blank" rel="noopener" aria-label="TikTok">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M13.2 3.5v11.7a3.9 3.9 0 1 1-3.9-3.9M13.2 3.5c.3 2.9 2.2 4.8 5 5" /></svg>
        </a>
      </li>
    </ul>
  );
}

function Firma() {
  return (
    <address className="sb-firma">
      <b>{firma.denumire}</b>
      <span>CUI {firma.cui}</span>
      <span>Registrul Comerțului: {firma.regCom}</span>
      <span>Sediul: {firma.sediu}</span>
    </address>
  );
}

function Sal() {
  return (
    <a className="sb-sal" href="https://reclamatiisal.anpc.ro" target="_blank" rel="noopener">
      {/* fișierul oficial de pe anpc.ro are 201 × 50; nu se întinde la cei 250 din ordin */}
      <Image src="/anpc/sal.png" alt="ANPC: soluționarea alternativă a litigiilor" width={201} height={50} unoptimized />
    </a>
  );
}

function Mici() {
  return (
    <div className="sb-mici">
      <span>© 2026 buildwithac</span>
      <a href="/confidentialitate">Confidențialitate</a>
      <button type="button" onClick={() => window.dispatchEvent(new Event(EVENIMENT_SETARI))}>Setări cookie-uri</button>
      <a href="https://anpc.ro" target="_blank" rel="noopener">ANPC</a>
    </div>
  );
}

const UNDE = "Site-uri și automatizări pentru firme. București și toată România.";

function Antetul() {
  return (
    <div className="n-w">
      <div className="sb-sus">
        <div className="sb-noi">
          <Logo mare />
          <p className="sb-unde">{UNDE}</p>
          <Contact />
          <Retele />
        </div>
        <Servicii />
        <Pagini />
      </div>
      <div className="sb-jos"><Firma /><Sal /></div>
      <Mici />
    </div>
  );
}

function Telefonul() {
  return (
    <>
      <Semn className="sb-semn" />
      <div className="n-w">
        <p className="sb-indemn">Ai o întrebare? Sună-ne.</p>
        <Telefon />
        <div className="sb-rand"><Contact cuTelefon={false} /><Retele /></div>
        <div className="sb-sus">
          <div className="sb-noi"><Logo /><p className="sb-unde">{UNDE}</p></div>
          <Servicii />
          <Pagini />
        </div>
        <div className="sb-jos"><Firma /><Sal /></div>
        <Mici />
      </div>
    </>
  );
}

function Cartea() {
  return (
    <div className="n-w">
      <div className="sb-sus">
        <div className="sb-carte">
          <div className="sb-carte-sus"><Logo /><Retele /></div>
          <Contact />
          <Firma />
        </div>
        <div className="sb-mari">
          <Servicii />
          <Pagini />
        </div>
      </div>
      <div className="sb-jos"><p className="sb-unde">{UNDE}</p><Sal /></div>
      <Mici />
    </div>
  );
}

export function Subsol() {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("subsol", id);
    history.replaceState(null, "", u);
  };

  return (
    <footer className={`n-subsol sb sb-${v}`} data-fara-tipar>
      <div className="sb-comutator" role="group" aria-label="Varianta subsolului">
        <span>Subsol</span>
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>{x.nume}</button>
        ))}
      </div>
      {v === "a" ? <Antetul /> : v === "b" ? <Telefonul /> : <Cartea />}
    </footer>
  );
}
