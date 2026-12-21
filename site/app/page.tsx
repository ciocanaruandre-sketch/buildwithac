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
import { Calcul } from "@/components/nou/Calcul";
import { Formular } from "@/components/nou/Formular";
import { Subsol } from "@/components/nou/Subsol";
import { EROU, GRUPE, PROMISIUNI } from "@/components/nou/date";
import { SITE } from "@/lib/config";

// Homepage-ul (stilul B3, ales de Andrei pe 2026-12-15).
// Titlul din Google e cel de pe copertă, iar descrierea nu pomenește AI-ul (Andrei, 2026-12-21).
export const metadata: Metadata = {
  title: `${EROU.titlu1.replace(/\.$/, "")} · buildwithac`,
  description: "Demo gratuit, înainte să plătești. Facem site-uri, automatizări și CRM-uri, ca să fii găsit online și să nu mai pierzi timp cu mesaje și programări.",
  alternates: { canonical: "/" },
};

// numele și logo-ul firmei, pentru Google
const LD = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "buildwithac", url: SITE.url },
  { "@context": "https://schema.org", "@type": "Organization", name: "buildwithac", url: SITE.url, logo: `${SITE.url}/logo.png`, sameAs: [SITE.instagram.url, SITE.tiktok.url] },
];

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

export default function Acasa() {
  return (
    <div className="n-pagina">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <Antet />
      <main>
        <section className="n-erou">
          <div className="fd" aria-hidden="true" />
          <div className="n-w n-erou-grila">
            <div className="n-erou-text">
              <p className="n-eticheta"><b>{EROU.eticheta}</b></p>
              <h1>
                {EROU.titlu1} <span className="n-gri">{EROU.titlu2} <em>{EROU.cheie}</em></span>
              </h1>
              <p className="n-lead">{EROU.text}</p>
              <div className="n-ctas">
                <a className="n-btn n-btn-primar" href="#final">Cere analiza gratuită <Sageata /></a>
                <a className="n-btn n-btn-second" href="#servicii">Vezi serviciile</a>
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
        <Calcul />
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
                        <a className="n-rand" href={`/servicii/${s.slug}`}>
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

        {/* „Cine suntem” (CineSuntem.tsx) e scoasă deocamdată: Andrei o adaugă mai târziu (2026-12-20) */}

        <section className="n-sectiune n-final" id="final">
          <div className="n-w">
            <Formular />
          </div>
        </section>
      </main>
      <Subsol />
    </div>
  );
}
