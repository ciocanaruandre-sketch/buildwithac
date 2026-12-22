"use client";

import Image from "next/image";
import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTura } from "./bucla";
import { CLINICA, DURATA_NOTITA, NOTITE_SITE, SITEURI } from "./date";

/**
 * Secțiunea „Site-uri”: un telefon cu site-ul clinicii, care se derulează singur,
 * și patru notițe pe margini care se aprind pe rând (pe telefon, notița stă deasupra).
 */
export function Siteuri() {
  return (
    <section className="n-sectiune s-sectiune" id="site-uri">
      <div className="n-w">
        <div className="s-cap">
          <h2 className="n-cap"><span>{SITEURI.titlu}</span> <em>{SITEURI.cheie}</em></h2>
          <p className="s-text">{SITEURI.text}</p>
          <ul className="s-fapte">
            {SITEURI.fapte.map((f) => <li key={f}><Bifa />{f}</li>)}
          </ul>
        </div>
        <TelefonAdnotat />
      </div>
    </section>
  );
}

/** Site-ul clinicii (date fictive), desenat în ecranul telefonului. */
function MiniSite({ ecranRef }: { ecranRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="s-site">
      <div className="s-rola" ref={ecranRef}>
        <div className="s-nav" data-sectiune="sus">
          <b className="s-logo"><Dinte />{CLINICA.nume}</b>
          <span className="s-burger"><i /><i /></span>
        </div>
        <div className="s-erou">
          <div className="s-foto">
            <Image src="/concepte/clinica/foto/explica.webp" alt="" fill sizes="260px" />
          </div>
          <p className="s-titlu">{CLINICA.titlu}</p>
          <p className="s-par">{CLINICA.text}</p>
          <div className="s-butoane">
            <span className="s-btn1">Programează-te online</span>
            <span className="s-btn2">Sună</span>
          </div>
        </div>
        <div className="s-carduri" data-sectiune="servicii">
          <p className="s-mic">Servicii</p>
          {CLINICA.servicii.map((s) => (
            <div className="s-card" key={s.nume}>
              <b>{s.nume}</b>
              <span>{s.ce}</span>
            </div>
          ))}
        </div>
        <div className="s-recenzie" data-sectiune="recenzii">
          <span className="s-stele" aria-label="5 stele">★★★★★</span>
          <p>„{CLINICA.recenzie.text}”</p>
          <small>{CLINICA.recenzie.cine} · recenzie pe Google</small>
        </div>
        <div className="s-contact" data-sectiune="contact">
          <div className="s-harta" aria-hidden="true"><HartaMica /></div>
          <p><b>{CLINICA.adresa}</b><span>L–V 9–19 · S 9–14</span></p>
          <div className="s-butoane"><span className="s-btn1">Sună</span><span className="s-btn2">Drum până aici</span></div>
        </div>
        <div className="s-subsol"><b><Dinte />{CLINICA.nume}</b><span>Programări online, non-stop</span></div>
      </div>
    </div>
  );
}

const DURATE_B = NOTITE_SITE.map(() => DURATA_NOTITA);

function TelefonAdnotat() {
  const ref = useRef<HTMLDivElement>(null);
  const ecran = useRef<HTMLDivElement>(null);
  const { i, tura, merge, alege } = useTura(DURATE_B, ref);
  const notita = NOTITE_SITE[i];

  // mută site-ul din telefon la bucata notiței active, cel mult până la capătul lui. Cu transform (animat în nou.css),
  // nu cu scrollTo: derularea browserului dura 0,3 s și sărea din pixel în pixel
  useEffect(() => {
    const e = ecran.current;
    const tinta = e?.querySelector<HTMLElement>(`[data-sectiune="${notita.id}"]`);
    if (!e?.parentElement || !tinta) return;
    const capat = Math.max(0, e.offsetHeight - e.parentElement.clientHeight);
    e.style.transform = `translate3d(0, ${-Math.min(capat, Math.max(0, tinta.offsetTop - 44))}px, 0)`;
  }, [notita.id]);

  return (
    <div className="s-b" ref={ref}>
      <ul className="s-notite" role="tablist" aria-label="Ce are site-ul">
        {NOTITE_SITE.map((x, n) => (
          <li key={x.id} className={`s-notita s-notita-${n % 2 ? "dr" : "st"}`} style={{ gridRow: Math.floor(n / 2) + 1 }}>
            <button type="button" role="tab" aria-selected={n === i} className={n === i ? "activ" : ""} onClick={() => alege(n)}>
              <b>{x.titlu}</b>
              <span>{x.text}</span>
              <i className="s-bara-n" aria-hidden="true">
                {n === i && <i key={tura} style={{ animationDuration: `${DURATA_NOTITA}ms`, animationPlayState: merge ? "running" : "paused" }} />}
              </i>
            </button>
          </li>
        ))}
      </ul>
      <div className="s-tel-loc">
        <span className="a-sim s-sim-b">Simulare, date fictive</span>
        <div className="s-tel">
          <div className="s-tel-ecran">
            <div className="s-tel-stare" aria-hidden="true"><span>9:41</span><span className="s-insula-b" /><span>●●●</span></div>
            <MiniSite ecranRef={ecran} />
          </div>
        </div>
      </div>
      <div className="s-notita-mobil" aria-live="polite">
        <div className="s-notita-loc">
          {/* toate notițele, invizibile, țin înălțimea celei mai lungi: altfel telefonul tresare la fiecare schimbare */}
          {NOTITE_SITE.map((x) => <div key={x.id} className="s-notita-umbra" aria-hidden="true"><b>{x.titlu}</b><span>{x.text}</span></div>)}
          <AnimatePresence mode="wait">
            <motion.div key={notita.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
              <b>{notita.titlu}</b>
              <span>{notita.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="s-puncte">
          {NOTITE_SITE.map((x, n) => (
            <button key={x.id} type="button" aria-label={x.titlu} className={n === i ? "activ" : ""} onClick={() => alege(n)} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- iconițe ---- */
function Bifa() {
  return (
    <svg className="s-bifa" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Dinte() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3c-2.5 0-4 2-4 4.6 0 2.4 1.2 3.6 1.7 6 .5 2.6.9 7.4 2.8 7.4 1.7 0 1.6-4.6 3-6 .7-.7 2.3-.7 3 0 1.4 1.4 1.3 6 3 6 1.9 0 2.3-4.8 2.8-7.4.5-2.4 1.7-3.6 1.7-6C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3Z" fill="currentColor" />
    </svg>
  );
}
function HartaMica() {
  return (
    <svg viewBox="0 0 200 90" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="90" fill="#ece7df" />
      <path d="M-5 62 C 40 55, 80 70, 120 48 S 180 30, 210 36" stroke="#fff" strokeWidth="7" fill="none" />
      <path d="M60 -5 L 78 95 M140 -5 L 128 95" stroke="#fff" strokeWidth="4" fill="none" />
      <rect x="12" y="10" width="34" height="22" rx="3" fill="#dfe8d8" />
      <rect x="150" y="56" width="40" height="26" rx="3" fill="#dfe8d8" />
      <path d="M100 22c-6 0-10 4.4-10 9.8C90 39 100 48 100 48s10-9 10-16.2C110 26.4 106 22 100 22Z" fill="#8a1426" />
      <circle cx="100" cy="31.5" r="3.6" fill="#fff" />
    </svg>
  );
}
