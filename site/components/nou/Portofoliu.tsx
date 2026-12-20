"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siGoogledrive, siTelegram, type SimpleIcon } from "simple-icons";
import { useBucla, useViteza } from "./bucla";
import { CONCEPTE, PORTOFOLIU_NOU, type IdProiect } from "./date";

/**
 * Portofoliul: o carte pe proiect, cu o simulare în stânga (date fictive) și textul în dreapta.
 * Pe ecran lat, cărțile se așază una peste alta la derulare (sticky). Doar munca noastră.
 */
export function Portofoliu() {
  return (
    <section className="n-sectiune" id="portofoliu">
      <div className="n-w">
        <h2 className="n-cap"><span>Ce am construit deja.</span> <span className="n-gri">Iată câteva dintre <em>proiectele noastre.</em></span></h2>
        <p className="p-intro">Proiectele sunt reale. Ecranele de mai jos sunt simulări, cu date fictive.</p>
        <div className="p-stiva">
          {PORTOFOLIU_NOU.map((p, n) => (
            <article className={`p-carte p-${p.id}`} key={p.id} style={{ "--i": n } as CSSProperties}>
              <div className="p-panou">
                <span className="a-sim">{p.id === "concepte" ? "Concepte, nu clienți" : "Simulare, date fictive"}</span>
                <Simulare id={p.id} />
              </div>
              <div className="p-info">
                <p className="p-eticheta">{p.eticheta}</p>
                <p className="p-text">{p.text}</p>
                <ul className="p-bife">
                  {p.bife.map((b) => <li key={b}><Bifa />{b}</li>)}
                </ul>
                <h3 className="p-titlu">{p.titlu}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Simulare({ id }: { id: IdProiect }) {
  const ref = useRef<HTMLDivElement>(null);
  const f = useViteza();
  const redus = useReducedMotion();
  const tura = useBucla(Math.round((id === "concepte" ? 3200 : 6500) * f), ref);
  if (id === "concepte") {
    return <div className="p-sim" ref={ref}><ScenaConcepte fata={tura % CONCEPTE.length} /></div>;
  }
  // scena pornește când cartea intră în ecran (tura 1); la reluare, cea veche se stinge, apoi intră cea nouă
  const arata = tura > 0 || redus;
  return (
    <div className="p-sim" ref={ref}>
      <AnimatePresence mode="wait">
        {arata && (
          <motion.div
            key={tura}
            className="p-scena"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
          >
            {id === "crm" && <ScenaCrm f={f} />}
            {id === "imobiliare" && <ScenaImobiliare f={f} />}
            {id === "lipsuri" && <ScenaLipsuri f={f} />}
            {id === "carusele" && <ScenaCarusele f={f} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Câte momente (ms de la pornirea scenei, înmulțite cu `f`) au trecut. Scena se repornește prin `key`. */
function usePasi(momente: readonly number[], f: number) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = momente.map((m, k) => setTimeout(() => setP(k + 1), m * f));
    return () => t.forEach(clearTimeout);
  }, [momente, f]);
  return p;
}

const intra = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] as const } };

/* ---------- CRM: o cerere nouă din reclamă ajunge programată ---------- */
const MOMENTE_CRM = [120, 1500, 2900] as const;
const STARI = ["Nou", "Sunat", "Programat"] as const;

function ScenaCrm({ f }: { f: number }) {
  const p = usePasi(MOMENTE_CRM, f);
  const stare = STARI[Math.max(0, p - 1)];
  return (
    <div className="p-app">
      <div className="p-app-cap"><b>Lead-uri</b><span>azi</span></div>
      <div className="p-kpi">
        <div><small>Cereri azi</small><b>{p >= 1 ? 6 : 5}</b></div>
        <div><small>Programate</small><b className={p >= 3 ? "creste" : ""}>{p >= 3 ? 3 : 2}</b></div>
        <div><small>Din reclame</small><b>{p >= 1 ? 4 : 3}</b></div>
      </div>
      <div className="p-tabel">
        {p >= 1 && (
          <motion.div className="p-rand nou" layout {...intra}>
            <span className="p-nume">Elena V.</span><span className="p-sursa">Reclamă Meta</span>
            <motion.span key={stare} className={`p-stare ${stare.toLowerCase()}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>{stare}</motion.span>
          </motion.div>
        )}
        {[
          ["Vlad T.", "Reclamă Meta", "Nou"],
          ["Ioana P.", "WhatsApp", "Sunat"],
          ["Radu M.", "Formular", "Programat"],
        ].map(([nume, sursa, s]) => (
          <motion.div className="p-rand" layout key={nume} transition={{ duration: 0.4 }}>
            <span className="p-nume">{nume}</span><span className="p-sursa">{sursa}</span>
            <span className={`p-stare ${s.toLowerCase()}`}>{s}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- imobiliare: scor AI, Telegram pentru agent, e-mail pentru client ---------- */
const MOMENTE_IMO = [120, 1200, 2400, 3600] as const;

function ScenaImobiliare({ f }: { f: number }) {
  const p = usePasi(MOMENTE_IMO, f);
  return (
    <div className="p-col">
      {p >= 1 && (
        <motion.div className="p-card" {...intra}>
          <small>Cerere nouă · formular de pe site</small>
          <p><b>Andreea P.</b> caută un apartament cu 2 camere în Cluj, până la 110.000 €.</p>
        </motion.div>
      )}
      <div className="p-doua">
        {p >= 2 && (
          <motion.div className="p-card p-scor" {...intra}>
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="18" />
              <motion.circle cx="22" cy="22" r="18" className="plin" initial={{ pathLength: 0 }} animate={{ pathLength: 0.87 }} transition={{ duration: 1, ease: "easeOut" }} />
            </svg>
            <div><b>87</b><small>Scor AI · fierbinte</small></div>
          </motion.div>
        )}
        {p >= 3 && (
          <motion.div className="p-card p-tg" {...intra}>
            <small><Logo icon={siTelegram} /> Telegram · agentul</small>
            <p>Lead fierbinte (87): Andreea P., 2 camere, Cluj. Sun-o azi.</p>
          </motion.div>
        )}
      </div>
      {p >= 4 && (
        <motion.div className="p-card p-mail" {...intra}>
          <small>E-mail către Andreea</small>
          <b>3 apartamente potrivite pentru tine</b>
          <ul>
            {["2 camere · Mărăști · 104.000 €", "2 camere · Gheorgheni · 109.500 €", "2 camere · Bună Ziua · 98.000 €"].map((x, k) => (
              <motion.li key={x} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + k * 0.2 }}><i />{x}</motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}

/* ---------- clinica: cine n-a venit primește SMS, clinica primește raportul ---------- */
const MOMENTE_LIPSURI = [120, 1900, 3400] as const;
const PROGRAMARI = [
  { ora: "09:00", cine: "Ana M.", venit: true },
  { ora: "11:30", cine: "Maria D.", venit: false },
  { ora: "14:00", cine: "Paul R.", venit: true },
  { ora: "17:30", cine: "Dan C.", venit: false },
];

function ScenaLipsuri({ f }: { f: number }) {
  const p = usePasi(MOMENTE_LIPSURI, f);
  return (
    <div className="p-col">
      <div className="p-ceas"><IcCeas /> 21:00 · pornește singură</div>
      {p >= 1 && (
        <motion.div className="p-card p-lista" {...intra}>
          <small>Programările de azi</small>
          {PROGRAMARI.map((x, k) => (
            <div className="p-prog" key={x.cine}>
              <span>{x.ora}</span><b>{x.cine}</b>
              <motion.em className={x.venit ? "da" : "nu"} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + k * 0.25 }}>
                {x.venit ? "a venit" : "n-a venit"}
              </motion.em>
            </div>
          ))}
        </motion.div>
      )}
      {p >= 2 && (
        <motion.div className="p-sms" {...intra}>
          <small>SMS către Maria D.</small>
          <p>Bună, Maria! Ne pare rău că n-ați ajuns azi. Alegeți altă oră aici: clinica-ta.ro/programare</p>
        </motion.div>
      )}
      {p >= 3 && (
        <motion.div className="p-card p-tg" {...intra}>
          <small><Logo icon={siTelegram} /> Telegram · clinica</small>
          <p>Raportul zilei: 12 programări, 2 lipsuri. Amândurora le-a plecat SMS-ul.</p>
        </motion.div>
      )}
    </div>
  );
}

/* ---------- carusele: știrea, slide-urile, Drive, Telegram ---------- */
const MOMENTE_CARUSEL = [120, 1400, 2800, 3900] as const;
const SLIDE = ["Ce s-a schimbat în ChatGPT săptămâna asta", "1. Memoria ține minte proiectele", "Salvează postarea pentru mai târziu"];

function ScenaCarusele({ f }: { f: number }) {
  const p = usePasi(MOMENTE_CARUSEL, f);
  return (
    <div className="p-col">
      {p >= 1 && (
        <motion.div className="p-card" {...intra}>
          <small>07:00 · știrea aleasă</small>
          <p><b>Ce s-a schimbat în ChatGPT săptămâna asta</b></p>
        </motion.div>
      )}
      <div className="p-slide">
        {p >= 2 && SLIDE.map((s, k) => (
          <motion.div key={s} className={`p-slid s${k}`} initial={{ opacity: 0, y: 14, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: k * 0.3, duration: 0.45 }}>
            <span>{k + 1}/3</span>
            <b>{s}</b>
          </motion.div>
        ))}
      </div>
      <div className="p-doua">
        {p >= 3 && (
          <motion.div className="p-card p-drive" {...intra}>
            <Logo icon={siGoogledrive} /><div><b>Salvat în Drive</b><small>carusel-azi · 3 imagini</small></div>
          </motion.div>
        )}
        {p >= 4 && (
          <motion.div className="p-card p-tg" {...intra}>
            <small><Logo icon={siTelegram} /> Telegram</small>
            <p>Caruselul de azi e gata. Te uiți peste el?</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ---------- conceptele: trei cărți care se rotesc ---------- */
const LOCURI = [
  { x: "0%", scale: 1, rotate: 0, zIndex: 3, opacity: 1 },
  { x: "34%", scale: 0.86, rotate: 5, zIndex: 2, opacity: 0.85 },
  { x: "-34%", scale: 0.86, rotate: -5, zIndex: 1, opacity: 0.85 },
];

function ScenaConcepte({ fata }: { fata: number }) {
  return (
    <div className="p-evantai">
      {CONCEPTE.map((c, k) => {
        const loc = LOCURI[(k - fata + CONCEPTE.length) % CONCEPTE.length];
        return (
          <motion.a
            key={c.nume}
            href={c.link}
            className="p-concept"
            animate={loc}
            style={{ zIndex: loc.zIndex }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="p-concept-poza"><Image src={c.poza} alt="" fill sizes="240px" /></span>
            <span className="p-concept-jos"><b>{c.nume}</b><em>Concept</em></span>
            <span className="p-concept-vezi">Vezi conceptul <Sageata /></span>
          </motion.a>
        );
      })}
    </div>
  );
}

/* ---------- iconițe ---------- */
function Logo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="p-logo" role="img" aria-label={icon.title}>
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  );
}
function Bifa() {
  return (
    <svg className="s-bifa" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IcCeas(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
  );
}
function Sageata() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" width="12" height="12">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
