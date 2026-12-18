"use client";

import { useEffect, useRef, useState } from "react";
import { lenis } from "@/components/layout/LenisProvider";
import { SITE } from "@/lib/config";
import { GRUPE } from "./date";
import { Logo } from "./Logo";

// Bara de sus, varianta C „Foaia” (aleasă de Andrei pe 2026-12-16; A „Lista” și B „Banda” șterse):
// pe ecran lat, „Servicii ▾” deschide un panou mare, cu propoziția și prețul fiecărui serviciu și un card „Cere analiza”;
// pe telefon, butonul ☰ ridică de jos o foaie cu serviciile pe grupe.
// Link-urile sunt <a> cu /nou#…, ca să meargă și de pe paginile de serviciu (cu <Link>, Next 16 păstrează pagina veche ascunsă).
const LINKURI = [
  { href: "/nou#cum-lucram", nume: "Cum lucrăm" },
  { href: "/nou#portofoliu", nume: "Portofoliu" },
  { href: "/nou/ghiduri", nume: "Ghiduri" },
];

const href = (slug: string) => `/nou/servicii/${slug}`;

function Sageata({ jos }: { jos?: boolean }) {
  return (
    <svg className={jos ? "an-jos" : "n-sag"} viewBox="0 0 16 16" aria-hidden="true">
      {jos
        ? <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

/** Lista serviciilor pe grupe. `lung`: cu propoziția fiecăruia (panoul de pe ecran lat). */
function ListaServicii({ activ, lung, inchide }: { activ?: string; lung?: boolean; inchide: () => void }) {
  return (
    <div className="an-grupe">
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

/** `formular`: unde duce „Analiză gratuită”; pe paginile fără formular (404, confidențialitatea), la cel de pe prima pagină. */
export function Antet({ activ, formular = "#formular" }: { activ?: string; formular?: string }) {
  const [sus, setSus] = useState(false);
  /** „lista”: panoul „Servicii” de pe ecran lat; „foaie”: meniul de pe telefon */
  const [deschis, setDeschis] = useState<null | "lista" | "foaie">(null);
  const cap = useRef<HTMLElement>(null);

  useEffect(() => {
    const f = () => setSus(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // foaia de pe telefon oprește derularea paginii de dedesubt; Esc închide orice
  useEffect(() => {
    if (!deschis) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDeschis(null);
    // panoul de pe ecran lat se închide la un clic în afara barei
    const afara = (e: PointerEvent) => deschis === "lista" && !cap.current?.contains(e.target as Node) && setDeschis(null);
    window.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", afara);
    if (deschis === "foaie") {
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

  const inchide = () => setDeschis(null);
  const comuta = (ce: "lista" | "foaie") => setDeschis((d) => (d === ce ? null : ce));

  return (
    <>
      <header ref={cap} className={`n-nav${sus || deschis ? " sus" : ""}`}>
        <div className="n-nav-in">
          <a className="n-logo" href="/nou" aria-label="buildwithac, prima pagină">
            <Logo />
          </a>
          <nav className="n-linkuri" aria-label="Meniu">
            <button type="button" className="an-btn-servicii" aria-expanded={deschis === "lista"} onClick={() => comuta("lista")}>
              Servicii <Sageata jos />
            </button>
            {LINKURI.map((l) => <a key={l.href} href={l.href}>{l.nume}</a>)}
          </nav>
          <a className="n-wa" href={SITE.telefon.whatsapp} target="_blank" rel="noopener">
            <i aria-hidden="true" />WhatsApp
          </a>
          <a className="n-btn n-btn-mic" href={formular} onClick={inchide}>Analiză gratuită</a>
          <button type="button" className="an-meniu" aria-expanded={deschis === "foaie"} aria-label={deschis === "foaie" ? "Închide meniul" : "Deschide meniul"} onClick={() => comuta("foaie")}>
            <span className={`an-burger${deschis === "foaie" ? " x" : ""}`} aria-hidden="true"><i /><i /></span>
          </button>
        </div>

        {deschis === "lista" && (
          <div className="an-lista">
            <ListaServicii activ={activ} lung inchide={inchide} />
            <a className="an-ajutor" href={formular} onClick={inchide}>
              <b>Nu știi de unde să începi?</b>
              <span>Ne spui ce te încurcă, iar noi îți spunem ce merită făcut. Analiza e gratuită.</span>
              <span className="an-ajutor-l">Cere analiza <Sageata /></span>
            </a>
          </div>
        )}
      </header>

      {deschis === "foaie" && (
        <>
          <div className="an-umbra" onClick={inchide} aria-hidden="true" />
          <div className="an-foaie" role="dialog" aria-label="Meniu">
            <span className="an-maner" aria-hidden="true" />
            <ListaServicii activ={activ} inchide={inchide} />
            <ul className="an-mici">
              {LINKURI.map((l) => <li key={l.href}><a href={l.href} onClick={inchide}>{l.nume}</a></li>)}
            </ul>
            <div className="an-foaie-jos">
              <a className="n-btn n-btn-second" href={SITE.telefon.whatsapp} target="_blank" rel="noopener" onClick={inchide}><i className="an-punct" aria-hidden="true" />WhatsApp</a>
              <a className="n-btn n-btn-primar" href={formular} onClick={inchide}>Analiză gratuită <Sageata /></a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
