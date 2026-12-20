"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { siFacebook, siGmail, siGooglecalendar, siGooglemaps, siGooglesheets, siInstagram, siN8n, siWhatsapp, type SimpleIcon } from "simple-icons";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Marquee } from "@/components/ui/marquee";
import { CE_PRIMESTI } from "./date";

/** Grila „Ce primești”: cinci celule, fiecare cu o mică demonstrație. */
export function CePrimesti() {
  return (
    <section className="n-sectiune" id="ce-primesti">
      <div className="n-w">
        <h2 className="n-cap"><span>{CE_PRIMESTI.titlu}</span> <em>{CE_PRIMESTI.cheie}</em></h2>
        <div className="g-grila">
          <Celula clasa="g-surse" titlu="Cererile vin din mai multe surse," gri="iar ele ajung într-un singur loc.">
            <Surse />
          </Celula>
          <Celula clasa="g-modif" titlu="Ne spui ce modificări sunt necesare," gri="iar noi le efectuăm într-o zi lucrătoare.">
            <Modificare />
          </Celula>
          <Celula clasa="g-grafic" titlu="Vezi de unde vin cererile," gri="lună de lună.">
            <Grafic />
          </Celula>
          <Celula clasa="g-unelte" titlu="Ce folosești deja," gri="fără programe noi de învățat.">
            <Unelte />
          </Celula>
          <Celula clasa="g-domeniu" titlu="Domeniul și conturile," gri="pe numele tău.">
            <Domeniu />
          </Celula>
        </div>
      </div>
    </section>
  );
}

function Celula({ clasa, titlu, gri, children }: { clasa: string; titlu: string; gri: string; children: ReactNode }) {
  return (
    <article className={`g-celula ${clasa}`}>
      <h3>{titlu} <span className="n-gri">{gri}</span></h3>
      <div className="g-demo">{children}</div>
    </article>
  );
}

/* ---- 1. sursele legate de CRM, cu Animated Beam ---- */
type Ref = RefObject<HTMLDivElement | null>;

function Surse() {
  const cadru = useRef<HTMLDivElement>(null);
  const tinta = useRef<HTMLDivElement>(null);
  const r0 = useRef<HTMLDivElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const redus = useReducedMotion() ?? false;
  const [s0, s1, s2, s3] = CE_PRIMESTI.surse;
  return (
    <div className="g-raze" ref={cadru}>
      <div className="g-col">
        <Nod ref={r0} eticheta={s0}><IcSite /></Nod>
        <Nod ref={r1} eticheta={s1}><Logo icon={siWhatsapp} /></Nod>
        <Nod ref={r2} eticheta={s2}><Logo icon={siInstagram} /></Nod>
        <Nod ref={r3} eticheta={s3}><IcTelefon /></Nod>
      </div>
      <div className="g-tinta" ref={tinta}>
        <b>C</b>
        <span>CRM-ul tău</span>
      </div>
      <Raza cadru={cadru} de={r0} la={tinta} n={0} redus={redus} />
      <Raza cadru={cadru} de={r1} la={tinta} n={1} redus={redus} />
      <Raza cadru={cadru} de={r2} la={tinta} n={2} redus={redus} />
      <Raza cadru={cadru} de={r3} la={tinta} n={3} redus={redus} />
    </div>
  );
}

function Nod({ ref, eticheta, children }: { ref: Ref; eticheta: string; children: ReactNode }) {
  return (
    <div className="g-nod" ref={ref} title={eticheta}>
      {children}
      <span>{eticheta}</span>
    </div>
  );
}

function Raza({ cadru, de, la, n, redus }: { cadru: Ref; de: Ref; la: Ref; n: number; redus: boolean }) {
  return (
    <AnimatedBeam
      containerRef={cadru}
      fromRef={de}
      toRef={la}
      curvature={(1.5 - n) * 18}
      duration={redus ? 0 : 3.2}
      delay={n * 0.45}
      pathColor="#8a1426"
      pathOpacity={0.12}
      pathWidth={2}
      gradientStartColor="#b2263c"
      gradientStopColor="#f2a9b3"
      repeat={redus ? 0 : Infinity}
    />
  );
}

/* ---- 2. cererea de modificare, cu bifele care apar ---- */
function Modificare() {
  const ref = useRef<HTMLDivElement>(null);
  const vazut = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div className="g-chat" ref={ref}>
      <motion.p className="g-bula" initial={{ opacity: 0, y: 10 }} animate={vazut ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4 }}>
        {CE_PRIMESTI.modificare.cerere}
      </motion.p>
      <motion.small initial={{ opacity: 0 }} animate={vazut ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}>
        3 lucruri făcute
      </motion.small>
      <ul>
        {CE_PRIMESTI.modificare.facut.map((f, n) => (
          <motion.li key={f} initial={{ opacity: 0, x: -8 }} animate={vazut ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1 + n * 0.45, duration: 0.35 }}>
            <Bifa />{f}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ---- 3. graficul (exemplu, fără cifre) ---- */
function Grafic() {
  const ref = useRef<HTMLDivElement>(null);
  const vazut = useInView(ref, { once: true, amount: 0.5 });
  const linie = "M8 104 C 40 98, 52 86, 78 88 S 120 70, 146 66 S 190 58, 214 40 S 252 30, 272 18";
  const umbra = "M8 112 C 40 110, 60 104, 86 106 S 130 100, 156 98 S 210 94, 272 88";
  return (
    <div className="g-grafic-cadru" ref={ref}>
      <div className="g-grafic-cap"><span>Cereri pe lună</span><em className="g-exemplu">exemplu</em></div>
      <svg viewBox="0 0 280 124" role="img" aria-label="Exemplu de grafic: cererile din site cresc de la o lună la alta">
        <defs>
          <linearGradient id="g-arie" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#8a1426" stopOpacity=".16" />
            <stop offset="1" stopColor="#8a1426" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={umbra} fill="none" stroke="#bdb6ad" strokeWidth="1.6" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={vazut ? { pathLength: 1 } : {}} transition={{ duration: 1.4, ease: "easeOut" }} />
        <motion.path d={`${linie} L272 124 L8 124 Z`} fill="url(#g-arie)"
          initial={{ opacity: 0 }} animate={vazut ? { opacity: 1 } : {}} transition={{ delay: 1, duration: 0.6 }} />
        <motion.path d={linie} fill="none" stroke="#8a1426" strokeWidth="2.2" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={vazut ? { pathLength: 1 } : {}} transition={{ duration: 1.6, ease: "easeOut" }} />
        <motion.circle cx="214" cy="40" r="4" fill="#fff" stroke="#8a1426" strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }} animate={vazut ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.5 }} />
      </svg>
      <div className="g-legenda"><span><i className="a" />Din site</span><span><i />Din reclame</span></div>
    </div>
  );
}

/* ---- 4. uneltele, cu Marquee ---- */
const UNELTE: SimpleIcon[] = [siWhatsapp, siGmail, siGooglecalendar, siInstagram, siFacebook, siGooglemaps, siGooglesheets, siN8n];
function Unelte() {
  return (
    <div className="g-marquee">
      <Marquee pauseOnHover className="[--duration:28s] [--gap:.75rem]">
        {UNELTE.slice(0, 4).map((u) => <Placa key={u.slug} icon={u} />)}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:28s] [--gap:.75rem]">
        {UNELTE.slice(4).map((u) => <Placa key={u.slug} icon={u} />)}
      </Marquee>
    </div>
  );
}
function Placa({ icon }: { icon: SimpleIcon }) {
  return (
    <span className="g-placa" title={icon.title}>
      <Logo icon={icon} />
    </span>
  );
}

/* ---- 5. domeniul ---- */
function Domeniu() {
  const ref = useRef<HTMLDivElement>(null);
  const vazut = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div className="g-fisa" ref={ref}>
      {CE_PRIMESTI.domeniu.map((r, n) => (
        <motion.div key={r.cheie} className="g-fisa-rand" initial={{ opacity: 0, y: 6 }} animate={vazut ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 + n * 0.25 }}>
          <span>{r.cheie}</span>
          <b>{"bifa" in r && <Bifa />}{r.valoare}</b>
        </motion.div>
      ))}
    </div>
  );
}

/* ---- iconițe ---- */
function Logo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="g-logo" aria-label={icon.title} role="img">
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  );
}
function IcSite() {
  return <svg viewBox="0 0 24 24" className="g-ic"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>;
}
function IcTelefon() {
  return <svg viewBox="0 0 24 24" className="g-ic"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
}
function Bifa() {
  return (
    <svg className="g-bifa" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
