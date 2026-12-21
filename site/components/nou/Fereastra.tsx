"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRedus } from "./bucla";
import { AnimatedList } from "@/components/ui/animated-list";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { CALENDAR, CERERI, CLIENT, CONVERSATIE, CRM, MENIU, RECENZIE, SCENE, type Meniu } from "./date";

/**
 * Primul ecran: o fereastră ca de Mac în care urmărim o singură cerere, în 5 scene legate.
 * Scenele trec singure; liniuțele de sus arată unde ești și se pot apăsa.
 * Se oprește când fereastra iese din ecran sau fila e ascunsă; cu mișcare redusă nu trece singură.
 */
export function Fereastra() {
  const [i, setI] = useState(0);
  const [tura, setTura] = useState(0); // crește la fiecare scenă, ca animațiile să pornească din nou
  const ref = useRef<HTMLDivElement>(null);
  const vizibil = useInView(ref, { amount: 0.35 });
  const redus = useRedus();
  const [filaAscunsa, setFilaAscunsa] = useState(false);
  const merge = vizibil && !redus && !filaAscunsa;

  useEffect(() => {
    const f = () => setFilaAscunsa(document.hidden);
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  useEffect(() => {
    if (!merge) return;
    const t = setTimeout(() => {
      setI((x) => (x + 1) % SCENE.length);
      setTura((x) => x + 1);
    }, SCENE[i].durata);
    return () => clearTimeout(t);
  }, [i, tura, merge]);

  const mergiLa = (n: number) => {
    setI(n);
    setTura((x) => x + 1);
  };
  const scena = SCENE[i];

  return (
    <div className="f-scena" ref={ref}>
      <div className="f-sus">
        <div className="f-liniute" role="tablist" aria-label="Pașii unei cereri">
          {SCENE.map((s, n) => (
            <button
              key={s.meniu}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={s.eticheta}
              className={n < i ? "gata" : n === i ? "acum" : ""}
              onClick={() => mergiLa(n)}
            >
              <i key={n === i ? `a${tura}` : "x"} style={{ animationDuration: `${s.durata}ms`, animationPlayState: merge ? "running" : "paused" }} />
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={i}
            className="f-eticheta"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
          >
            {scena.eticheta}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="f-mac">
        <div className="f-bara">
          <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
          <span aria-hidden="true">Clinica dentară · panoul de lucru</span>
          <b className="f-sim">Simulare, date fictive</b>
        </div>
        <div className="f-corp">
          <nav className="f-meniu" aria-hidden="true">
            <div className="f-firma"><b>C</b>Clinica dentară</div>
            {MENIU.map((m) => (
              <div key={m.id} className={m.id === scena.meniu ? "activ" : ""}>
                {m.id === scena.meniu && (
                  <motion.span layoutId="f-activ" className="f-pastila" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                )}
                <Icon id={m.id} />
                <span>{m.nume}</span>
              </div>
            ))}
          </nav>
          <div className="f-continut" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${i}-${tura}`}
                className="f-panou"
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {i === 0 && <ScenaCereri />}
                {i === 1 && <ScenaMesaje />}
                {i === 2 && <ScenaCalendar />}
                {i === 3 && <ScenaCrm />}
                {i === 4 && <ScenaRecenzie />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- scenele ---------- */

const apare = (intarziere: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: intarziere, duration: 0.4, ease: [0.2, 0.7, 0.2, 1] as const },
});

function Cap({ titlu, detaliu }: { titlu: string; detaliu?: string }) {
  return (
    <div className="f-cap">
      <b>{titlu}</b>
      {detaliu && <span>{detaliu}</span>}
    </div>
  );
}

function ScenaCereri() {
  return (
    <>
      <Cap titlu="Cereri" detaliu="azi" />
      <AnimatedList delay={900} className="f-lista">
        {CERERI.map((c) => (
          <div key={c.nume} className={`f-cerere${"nou" in c ? " nou" : ""}`}>
            <Sursa sursa={c.sursa} />
            <div>
              <small><b>{c.nume}</b> · {c.sursa}<em>{c.ora}</em></small>
              <p>{c.text}</p>
            </div>
            {"nou" in c && <span className="f-nou">Nou</span>}
          </div>
        ))}
      </AnimatedList>
    </>
  );
}

function ScenaMesaje() {
  const pornire = 900;
  const viteza = 32;
  const gataScris = (pornire + CONVERSATIE.raspuns.length * viteza) / 1000;
  return (
    <>
      <Cap titlu={CLIENT.nume} detaliu="Formular de pe site" />
      <div className="f-chat">
        <motion.p className="f-bula el" {...apare(0.15)}>{CONVERSATIE.intrebare}</motion.p>
        <motion.div className="f-bula noi" {...apare(0.6)}>
          <TypingAnimation as="span" duration={viteza} delay={pornire - 600} startOnView={false} className="f-scris">
            {CONVERSATIE.raspuns}
          </TypingAnimation>
        </motion.div>
        <motion.span className="f-trimis" {...apare(gataScris + 0.2)}>
          <Bifa /> {CONVERSATIE.trimis}
        </motion.span>
        <motion.p className="f-bula el" {...apare(gataScris + 1.2)}>{CONVERSATIE.alegere}</motion.p>
      </div>
    </>
  );
}

function ScenaCalendar() {
  return (
    <>
      <Cap titlu="Joi" detaliu="Calendarul clinicii" />
      <div className="f-zi">
        {CALENDAR.map((c, n) => (
          <motion.div key={c.ora} className={`f-slot${"nou" in c ? " nou" : ""}`} {...apare("nou" in c ? 0.9 : 0.1 + n * 0.08)}>
            <time>{c.ora}</time>
            <div><b>{c.cine}</b><span>{c.ce}</span></div>
          </motion.div>
        ))}
      </div>
      <motion.p className="f-nota" {...apare(1.9)}>
        <Bifa /> Reamintire pusă: miercuri la 17:30, pe e-mail
      </motion.p>
    </>
  );
}

function ScenaCrm() {
  const [schimbat, setSchimbat] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSchimbat(true), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <Cap titlu="Clienți" detaliu="CRM" />
      <div className="f-tabel">
        <div className="f-rand f-antet"><span>Nume</span><span>Sursă</span><span>Stare</span></div>
        {CRM.map((r, n) => (
          <motion.div key={r.nume} className={`f-rand${"devine" in r ? " nou" : ""}`} {...apare("devine" in r ? 0.5 : 0.08 * n)}>
            <span><b>{r.nume}</b></span>
            <span>{r.sursa}</span>
            <span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.em
                  key={"devine" in r && schimbat ? "dupa" : "inainte"}
                  className={`f-stare ${("devine" in r && schimbat ? r.devine : r.stare).toLowerCase()}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                >
                  {"devine" in r && schimbat ? r.devine : r.stare}
                </motion.em>
              </AnimatePresence>
            </span>
          </motion.div>
        ))}
      </div>
      <motion.p className="f-nota" {...apare(2.2)}>
        <Bifa /> Cererea, mesajele și programarea, în aceeași fișă
      </motion.p>
    </>
  );
}

function ScenaRecenzie() {
  return (
    <>
      <Cap titlu="Recenzii" detaliu="Google" />
      <div className="f-chat">
        <motion.p className="f-bula noi" {...apare(0.2)}>{RECENZIE.mesaj}</motion.p>
        <motion.div className="f-recenzie" {...apare(1.4)}>
          <div className="f-stele" aria-label="5 stele">
            {[0, 1, 2, 3, 4].map((n) => (
              <motion.svg
                key={n}
                viewBox="0 0 20 20"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 + n * 0.12, type: "spring", stiffness: 500, damping: 22 }}
              >
                <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
              </motion.svg>
            ))}
          </div>
          <p>„{RECENZIE.text}”</p>
          <small>{CLIENT.nume} · recenzie nouă pe Google</small>
        </motion.div>
      </div>
    </>
  );
}

/* ---------- iconițe ---------- */

function Bifa() {
  return (
    <svg className="f-bifa" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sursa({ sursa }: { sursa: string }) {
  const cls = sursa.startsWith("Formular") ? "site" : sursa === "WhatsApp" ? "wa" : "ig";
  return (
    <span className={`f-sursa ${cls}`} aria-hidden="true">
      {cls === "site" && <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18" /></svg>}
      {cls === "wa" && <svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>}
      {cls === "ig" && <svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /></svg>}
    </span>
  );
}

function Icon({ id }: { id: Meniu }) {
  const d: Record<Meniu, ReactNode> = {
    cereri: <path d="M4 13h4l2 3h4l2-3h4M5 5h14l1 8v6H4v-6z" />,
    mesaje: <path d="M4 5h16v11H9l-5 4z" />,
    calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4m6-4v4" /></>,
    clienti: <><circle cx="9" cy="9" r="3.2" /><path d="M3.5 19c.6-3 3-4.6 5.5-4.6s4.9 1.6 5.5 4.6M16 6.5a3 3 0 0 1 0 5.6M18 14.6c1.4.7 2.3 2.2 2.5 4.4" /></>,
    recenzii: <path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{d[id]}</svg>;
}
