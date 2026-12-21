"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Marquee } from "@/components/ui/marquee";
import { useTura } from "./bucla";
import { DURATA_PAS, INTREBARI, PASI } from "./date";

const DURATE = PASI.map(() => DURATA_PAS);

const ICONITE: ReactNode[] = [
  <path key="0" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  <g key="1"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 13h6M7 16h4" /></g>,
  <g key="2"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></g>,
  <g key="3"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></g>,
  <g key="4"><path d="M12 3v12M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></g>,
];

/**
 * „Cum lucrăm”: întrebările pe care ni le pun firmele alunecă pe trei rânduri,
 * apoi cei cinci pași, care trec singuri (bara de deasupra arată cât mai stă pasul).
 */
export function CumLucram() {
  const ref = useRef<HTMLDivElement>(null);
  const { i, tura, merge, alege } = useTura(DURATE, ref);
  const pas = PASI[i];

  return (
    <section className="n-sectiune c-sectiune" id="cum-lucram">
      <div className="n-w">
        <p className="c-pastila"><i />Cum lucrăm</p>
        <h2 className="n-cap c-titlu"><span>De la primirea materialelor la site‑ul publicat,</span> <em>în 2–3 săptămâni.</em></h2>
      </div>

      <div className="c-intrebari" aria-label="Întrebări pe care ni le pun firmele">
        {INTREBARI.map((rand, n) => (
          <Marquee key={n} reverse={n % 2 === 1} pauseOnHover className={n === 1 ? "[--duration:46s] [--gap:.6rem]" : "[--duration:38s] [--gap:.6rem]"}>
            {rand.map((q) => <span className="c-q" key={q}>{q}</span>)}
          </Marquee>
        ))}
      </div>

      <div className="n-w" ref={ref}>
        <div className="c-pasi" role="tablist" aria-label="Pașii">
          {PASI.map((x, n) => (
            <button key={x.nume} type="button" role="tab" aria-selected={n === i} className={n === i ? "activ" : n < i ? "trecut" : ""} onClick={() => alege(n)}>
              <i className="c-bara" aria-hidden="true">
                {n === i && <i key={tura} style={{ animationDuration: `${DURATA_PAS}ms`, animationPlayState: merge ? "running" : "paused" }} />}
              </i>
              <span className="c-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONITE[n]}</svg></span>
              <b>{x.nume}</b>
              <small>{x.termen}</small>
            </button>
          ))}
        </div>

        <div className="c-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={pas.nume}
              className="c-card-in"
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
              transition={{ duration: 0.35 }}
            >
              <span className="c-nr"><em>{String(i + 1).padStart(2, "0")}</em></span>
              <div>
                <p className="c-din">Pasul {i + 1} din {PASI.length} · {pas.termen}</p>
                <h3>{pas.nume}</h3>
                <p>{pas.text}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
