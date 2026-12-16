"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { lenis } from "@/components/layout/LenisProvider";
import { DE_COMPLETAT, GRUPE } from "./date";

// Bara de sus, în 3 variante de comparat (comutatorul jos-stânga, `?meniu=a|b|c`), 2026-12-16:
// A „Lista”: „Servicii ▾” deschide o listă scurtă; pe telefon, un panou pe tot ecranul.
// B „Banda”: pe paginile de serviciu, sub bară, o bandă cu toate serviciile (cel deschis e marcat); pe telefon se trage în lateral.
// C „Foaia”: pe ecran lat, un panou mare cu descrieri; pe telefon, o foaie care urcă de jos.
// Link-urile sunt <a> cu /nou#…, ca să meargă și de pe paginile de serviciu (cu <Link>, Next 16 păstrează pagina veche ascunsă).
type Varianta = "a" | "b" | "c";
const VARIANTE: { id: Varianta; nume: string }[] = [
  { id: "a", nume: "Lista" },
  { id: "b", nume: "Banda" },
  { id: "c", nume: "Foaia" },
];

const LINKURI = [
  { href: "/nou#cum-lucram", nume: "Cum lucrăm" },
  { href: "/nou#portofoliu", nume: "Portofoliu" },
  { href: "/ghiduri", nume: "Ghiduri" },
];

const href = (slug: string) => `/nou/servicii/${slug}`;

/** Varianta din adresă (`?meniu=`); pe server și fără parametru, A. */
function dinAdresa(): Varianta {
  const m = new URLSearchParams(location.search).get("meniu");
  return m === "b" || m === "c" ? m : "a";
}
const faraAbonare = () => () => {};

function Sageata({ jos }: { jos?: boolean }) {
  return (
    <svg className={jos ? "an-jos" : "n-sag"} viewBox="0 0 16 16" aria-hidden="true">
      {jos
        ? <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

function Burger({ deschis }: { deschis: boolean }) {
  return (
    <span className={`an-burger${deschis ? " x" : ""}`} aria-hidden="true"><i /><i /></span>
  );
}

/** Lista serviciilor pe grupe. `lung`: cu propoziția fiecăruia (varianta C). */
function ListaServicii({ activ, lung, inchide }: { activ?: string; lung?: boolean; inchide: () => void }) {
  return (
    <div className={`an-grupe${lung ? " lung" : ""}`}>
      {GRUPE.map((g) => (
        <div key={g.nume} className="an-grupa">
          <p className="an-gnume">{g.nume}</p>
          <ul>
            {g.servicii.map((s) => (
              <li key={s.slug}>
                <a href={href(s.slug)} onClick={inchide} aria-current={s.slug === activ ? "page" : undefined}>
                  <span className="an-snume">{s.nume}</span>
                  {lung && <span className="an-sce">{s.ce}</span>}
                  <span className="an-spret">{s.pret}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Antet({ activ }: { activ?: string }) {
  const [sus, setSus] = useState(false);
  const [ales, setAles] = useState<Varianta | null>(null);
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const v = ales ?? initial;
  /** „lista”: lista „Servicii” de pe ecran lat (A, C); „panou”: meniul de pe telefon */
  const [deschis, setDeschis] = useState<null | "lista" | "panou">(null);
  const cap = useRef<HTMLElement>(null);
  const banda = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = () => setSus(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // B: serviciul deschis apare în bandă, chiar dacă pe telefon e la dreapta (fără să miște pagina pe verticală)
  useEffect(() => {
    const b = banda.current;
    const a = b?.querySelector<HTMLElement>('[aria-current="page"]');
    if (b && a) b.scrollLeft = a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2;
  }, [v, deschis]);

  // panoul de pe telefon oprește derularea paginii de dedesubt; Esc închide orice
  useEffect(() => {
    if (!deschis) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDeschis(null);
    // lista de pe ecran lat se închide la un clic în afara barei
    const afara = (e: PointerEvent) => deschis === "lista" && !cap.current?.contains(e.target as Node) && setDeschis(null);
    window.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", afara);
    if (deschis === "panou") {
      lenis.curent?.stop();
      document.documentElement.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", afara);
      lenis.curent?.start();
      document.documentElement.style.overflow = "";
    };
  }, [deschis]);

  const alege = (id: Varianta) => {
    setAles(id);
    setDeschis(null);
    const u = new URL(location.href);
    u.searchParams.set("meniu", id);
    history.replaceState(null, "", u);
  };
  const inchide = () => setDeschis(null);
  const comuta = (ce: "lista" | "panou") => setDeschis((d) => (d === ce ? null : ce));

  return (
    <>
      <header ref={cap} className={`n-nav an-${v}${sus || deschis ? " sus" : ""}${activ && v === "b" ? " cu-banda" : ""}`}>
        <div className="n-nav-in">
          <a className="n-logo" href="/nou">
            <Image src="/logo.webp" alt="" width={26} height={26} preload />
            buildwithac
          </a>
          <nav className="n-linkuri" aria-label="Meniu">
            {v === "b" ? (
              <a href="/nou#servicii">Servicii</a>
            ) : (
              <button type="button" className="an-btn-servicii" aria-expanded={deschis === "lista"} onClick={() => comuta("lista")}>
                Servicii <Sageata jos />
              </button>
            )}
            {LINKURI.map((l) => <a key={l.href} href={l.href}>{l.nume}</a>)}
          </nav>
          <a className="n-wa" href={DE_COMPLETAT.whatsapp}>
            <i aria-hidden="true" />WhatsApp
          </a>
          <a className="n-btn n-btn-mic" href="#formular" onClick={inchide}>Analiză gratuită</a>
          <button type="button" className="an-meniu" aria-expanded={deschis === "panou"} aria-label={deschis === "panou" ? "Închide meniul" : "Deschide meniul"} onClick={() => comuta("panou")}>
            <Burger deschis={deschis === "panou"} />
          </button>
        </div>

        {/* A și C, ecran lat: lista de sub „Servicii” */}
        {deschis === "lista" && v !== "b" && (
          <div className={`an-lista${v === "c" ? " mare" : ""}`}>
            <ListaServicii activ={activ} lung={v === "c"} inchide={inchide} />
            {v === "c" && (
              <a className="an-ajutor" href="#formular" onClick={inchide}>
                <b>Nu știi de unde să începi?</b>
                <span>Ne spui ce te încurcă, iar noi îți spunem ce merită făcut. Analiza e gratuită.</span>
                <span className="an-ajutor-l">Cere analiza <Sageata /></span>
              </a>
            )}
          </div>
        )}

        {/* B: banda cu serviciile, doar pe paginile de serviciu */}
        {v === "b" && activ && deschis !== "panou" && (
          <nav className="an-banda" aria-label="Servicii">
            <div className="an-banda-in" ref={banda}>
              {GRUPE.flatMap((g) => g.servicii).map((s) => (
                <a key={s.slug} href={href(s.slug)} aria-current={s.slug === activ ? "page" : undefined}>{s.nume}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* telefonul: A = panou pe tot ecranul, B = panou simplu, C = foaie de jos */}
      {deschis === "panou" && (
        <>
          {v === "c" && <div className="an-umbra" onClick={inchide} aria-hidden="true" />}
          <div className={`an-panou an-panou-${v}`} role="dialog" aria-label="Meniu">
            {v === "c" && <span className="an-maner" aria-hidden="true" />}
            {v === "b" ? (
              <ul className="an-simplu">
                <li><a href="/nou#servicii" onClick={inchide}>Servicii și prețuri</a></li>
                {LINKURI.map((l) => <li key={l.href}><a href={l.href} onClick={inchide}>{l.nume}</a></li>)}
              </ul>
            ) : (
              <>
                <ListaServicii activ={activ} lung={false} inchide={inchide} />
                <ul className="an-mici">
                  {LINKURI.map((l) => <li key={l.href}><a href={l.href} onClick={inchide}>{l.nume}</a></li>)}
                </ul>
              </>
            )}
            <div className="an-panou-jos">
              <a className="n-btn n-btn-second" href={DE_COMPLETAT.whatsapp} onClick={inchide}><i className="an-punct" aria-hidden="true" />WhatsApp</a>
              <a className="n-btn n-btn-primar" href="#formular" onClick={inchide}>Analiză gratuită <Sageata /></a>
            </div>
          </div>
        </>
      )}

      {/* doar cât alegem: comutatorul între variante (ascuns cât e deschis meniul de pe telefon) */}
      <div hidden={deschis === "panou"} className="an-comutator" role="group" aria-label="Varianta meniului">
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
            {x.id.toUpperCase()} <span>{x.nume}</span>
          </button>
        ))}
      </div>
    </>
  );
}
