import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { Fereastra } from "@/components/nou/Fereastra";
import { CePrimesti } from "@/components/nou/CePrimesti";
import { Automatizari } from "@/components/nou/Automatizari";
import { Siteuri } from "@/components/nou/Siteuri";
import { Portofoliu } from "@/components/nou/Portofoliu";
import { CumLucram } from "@/components/nou/CumLucram";
import { DE_COMPLETAT, EROU, GRUPE, PROMISIUNI } from "@/components/nou/date";

// Homepage-ul nou, în lucru (stilul B3). Ascuns: fără indexare, fără link din site.
export const metadata: Metadata = {
  title: "buildwithac · site-ul nou (ciornă)",
  robots: { index: false, follow: false },
};

const ICONITE: Record<string, ReactNode> = {
  proba: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  pret: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  cheie: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="M10.7 12.3 21 2m-5 5 3 3m-1-5 2 2" /></>,
  zi: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
};

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bifa() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PaginaNoua() {
  return (
    <div className="n-pagina">
      <Antet />
      <main>
        <section className="n-erou">
          <div className="fd" aria-hidden="true" />
          <div className="n-w n-erou-grila">
            <div className="n-erou-text">
              <p className="n-eticheta"><b>{EROU.eticheta}</b> {EROU.pentru}</p>
              <h1>
                {EROU.titlu1} <span className="n-gri">{EROU.titlu2} <em>{EROU.cheie}</em></span>
              </h1>
              <p className="n-lead">{EROU.text}</p>
              <div className="n-ctas">
                <a className="n-btn n-btn-primar" href="#final">Cere analiza gratuită <Sageata /></a>
                <a className="n-btn n-btn-second" href="#servicii">Vezi prețurile</a>
              </div>
              <ul className="n-bife">
                {EROU.bife.map((b) => <li key={b}><Bifa />{b}</li>)}
              </ul>
            </div>
            <div className="n-panou">
              <Fereastra />
            </div>
          </div>
        </section>

        <Siteuri />

        <section className="n-sectiune" id="promisiuni">
          <div className="n-w">
            <h2 className="n-cap"><span>Patru promisiuni,</span> <span className="n-gri"><em>aceleași</em> pentru fiecare client.</span></h2>
            <ol className="n-prom">
              {PROMISIUNI.map((p) => (
                <li key={p.semn}>
                  <span className="n-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONITE[p.semn]}</svg></span>
                  <h3>{p.titlu}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CePrimesti />
        <Automatizari />
        <Portofoliu />
        <CumLucram />

        <section className="n-sectiune" id="servicii">
          <div className="n-w">
            <h2 className="n-cap"><span>Ce facem și de la cât pornește.</span> <span className="n-gri">Prețul exact e în oferta scrisă și <em>nu mai crește.</em></span></h2>
            <div className="n-lista">
              {GRUPE.map((g) => (
                <div className="n-grupa" key={g.nume}>
                  <p className="n-grupa-nume">{g.nume}</p>
                  <ul>
                    {g.servicii.map((s) => (
                      <li key={s.slug}>
                        <a className="n-rand" href="#final">
                          <span className="n-nr">{String(s.nr).padStart(2, "0")}</span>
                          <h4>{s.nume}</h4>
                          <p>{s.ce}</p>
                          <span className="n-pret">{s.pret}</span>
                          <Sageata />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="n-sectiune n-final" id="final">
          <div className="n-w">
            <div className="n-final-card">
              <h2 className="n-cap"><span>Nu știi de unde să începi?</span> <em>Întreabă-ne.</em></h2>
              <p>Ne spui ce faci și ce te încurcă. Îți spunem dacă un site sau o automatizare are sens pentru tine, sau dacă îți ajunge ceva mai simplu.</p>
              <div className="n-ctas">
                <a className="n-btn n-btn-alb" href="#final">Cere analiza gratuită <Sageata /></a>
                <a className="n-btn n-btn-contur" href={DE_COMPLETAT.whatsapp}>Scrie-ne pe WhatsApp</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><span>© 2026 buildwithac</span><span>Ciornă: site-ul nou</span></div></footer>
    </div>
  );
}
