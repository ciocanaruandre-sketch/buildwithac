"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRedus } from "./bucla";
import { siWhatsapp } from "simple-icons";
import { AnimatedList } from "@/components/ui/animated-list";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { AUTOMATIZARI, DURATA_FILA, type IdAutomatizare } from "./date";

/**
 * „Automatizările”: lista din stânga trece singură de la o filă la alta (bara de sub fila activă arată cât mai stă),
 * iar fereastra din dreapta arată exemplul filei. Se oprește în afara ecranului și cu mișcare redusă.
 */
export function Automatizari() {
  const [i, setI] = useState(0);
  const [tura, setTura] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const vizibil = useInView(ref, { amount: 0.4 });
  const redus = useRedus();
  const merge = vizibil && !redus;
  const durata = DURATA_FILA;

  useEffect(() => {
    if (!merge) return;
    const t = setTimeout(() => {
      setI((x) => (x + 1) % AUTOMATIZARI.length);
      setTura((x) => x + 1);
    }, durata);
    return () => clearTimeout(t);
  }, [i, tura, merge, durata]);

  const alege = (n: number) => {
    setI(n);
    setTura((x) => x + 1);
  };
  const a = AUTOMATIZARI[i];

  return (
    <section className="n-sectiune" id="automatizari">
      <div className="n-w">
        <h2 className="n-cap"><span>Răspunsurile, reamintirile și notificările</span> <em>se trimit în mod automat.</em></h2>
        <div className="a-grila" ref={ref}>
          <ul className="a-lista" role="tablist" aria-label="Exemple de automatizări">
            {AUTOMATIZARI.map((x, n) => (
              <li key={x.id}>
                <button type="button" role="tab" aria-selected={n === i} className={n === i ? "activ" : ""} onClick={() => alege(n)}>
                  <span className="a-titlu">{x.titlu}</span>
                  <AnimatePresence initial={false}>
                    {n === i && (
                      <motion.span
                        className="a-text"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <span>{x.text}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {n === i && (
                    <i className="a-bara" aria-hidden="true">
                      <i key={tura} style={{ animationDuration: `${durata}ms`, animationPlayState: merge ? "running" : "paused" }} />
                    </i>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="a-panou">
            <span className="a-sim">Simulare, date fictive</span>
            <div className="a-ecran">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${a.id}-${tura}`}
                  className="a-exemplu"
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                  transition={{ duration: 0.35 }}
                >
                  <Exemplu id={a.id} f={RITM} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Ritmul exemplelor: întârzierile din cod se înmulțesc cu el, ca exemplul să se termine în timpul filei (3,8 s). */
const RITM = 0.62;

const apare = (intarziere: number, f: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: intarziere * f, duration: 0.4 * Math.max(f, 0.75), ease: [0.2, 0.7, 0.2, 1] as const },
});

function Exemplu({ id, f }: { id: IdAutomatizare; f: number }) {
  if (id === "whatsapp") return <ExWhatsapp f={f} />;
  if (id === "reamintire") return <ExReamintire f={f} />;
  if (id === "notificari") return <ExNotificari f={f} />;
  return <ExAsistent f={f} />;
}

function ExWhatsapp({ f }: { f: number }) {
  const raspuns = "Bună seara! Da, sâmbăta lucrăm între 9 și 14. Vreți să vă programez?";
  return (
    <div className="a-wa">
      <div className="a-wa-cap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siWhatsapp.path} fill="#fff" /></svg>
        <div><b>Clinica dentară</b><small>cont de business</small></div>
      </div>
      <div className="a-wa-fir">
        <motion.p className="a-wa-el" {...apare(0.2, f)}>Bună seara! Lucrați și sâmbăta?<time>22:14</time></motion.p>
        <motion.p className="a-wa-noi" {...apare(0.9, f)}>
          <TypingAnimation as="span" duration={30 * f} delay={300 * f} startOnView={false} className="f-scris">{raspuns}</TypingAnimation>
          <time>22:14 ✓✓</time>
        </motion.p>
        <motion.span className="a-eticheta" {...apare(3.6, f)}>Răspuns trimis în 8 secunde</motion.span>
      </div>
    </div>
  );
}

function ExReamintire({ f }: { f: number }) {
  const [confirmat, setConfirmat] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setConfirmat(true), 2600 * f);
    return () => clearTimeout(t);
  }, [f]);
  return (
    <div className="a-mail">
      <motion.div className="a-mail-card" {...apare(0.1, f)}>
        <small>De la: Clinica dentară · azi, 17:30</small>
        <b>Mâine, la 17:30: consultația dumneavoastră</b>
        <p>Bună ziua, Mihai! Vă așteptăm mâine la 17:30. Dacă nu mai puteți ajunge, alegeți altă oră.</p>
        <div className="a-mail-btn">
          <span className={confirmat ? "apasat" : ""}>Confirm</span>
          <span>Aleg altă oră</span>
        </div>
      </motion.div>
      <AnimatePresence>
        {confirmat && (
          <motion.p className="a-confirmat" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <BifaMica /> Mihai D. a confirmat. Programarea rămâne.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExNotificari({ f }: { f: number }) {
  const lista = [
    { cine: "Recenzie nouă pe Google", ce: "Ioana P. · 5 stele", cand: "acum 2 h" },
    { cine: "Programare confirmată", ce: "Mihai D. · mâine, 17:30", cand: "acum 12 min" },
    { cine: "Cerere nouă din reclama de pe Facebook", ce: "Radu M. · detartraj · vrea să fie sunat", cand: "acum" },
  ];
  return (
    <div className="a-notif">
      <p className="a-ceas">21:48<small>joi</small></p>
      <AnimatedList delay={900 * f} className="a-notif-lista">
        {lista.map((x) => (
          <div className="a-notif-card" key={x.cine}>
            <b className="a-notif-ic">C</b>
            <div><strong>{x.cine}</strong><span>{x.ce}</span></div>
            <time>{x.cand}</time>
          </div>
        ))}
      </AnimatedList>
    </div>
  );
}

/**
 * Simularea asistentului, singură (pe pagina „Asistent AI”): pornește când ajunge pe ecran și se reia la 9 s.
 * Aceeași conversație ca fila „Asistentul de pe site” de mai sus.
 */
export function SimulareAsistent() {
  const ref = useRef<HTMLDivElement>(null);
  const vizibil = useInView(ref, { amount: 0.4 });
  const redus = useRedus();
  const [tura, setTura] = useState(0);
  useEffect(() => {
    if (!vizibil || redus) return;
    const t = setTimeout(() => setTura((x) => x + 1), 9000);
    return () => clearTimeout(t);
  }, [vizibil, redus, tura]);
  return (
    <div className="a-panou sv-sim" ref={ref}>
      <span className="a-sim">Simulare, date fictive</span>
      <div className="a-ecran">
        {(vizibil || redus) && <div key={tura} className="a-exemplu"><ExAsistent f={0.8} /></div>}
      </div>
    </div>
  );
}

function ExAsistent({ f }: { f: number }) {
  const raspuns = "Un detartraj pornește de la 200 de lei. Prețul exact vi-l spune medicul la consultație. Vreți să vă programez?";
  return (
    <div className="a-site">
      <div className="a-site-cap"><b>C</b><div><strong>Asistentul clinicii</strong><small>răspunde de obicei imediat</small></div></div>
      <div className="a-site-fir">
        <motion.p className="a-site-el" {...apare(0.2, f)}>Cât costă un detartraj?</motion.p>
        <motion.p className="a-site-noi" {...apare(0.8, f)}>
          <TypingAnimation as="span" duration={26 * f} delay={300 * f} startOnView={false} className="f-scris">{raspuns}</TypingAnimation>
        </motion.p>
        <motion.div className="a-site-optiuni" {...apare(4.2, f)}>
          <span>Da, vreau o programare</span><span>Altă întrebare</span>
        </motion.div>
      </div>
      <div className="a-site-scrie">Scrie o întrebare…</div>
    </div>
  );
}

function BifaMica() {
  return (
    <svg className="f-bifa" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
