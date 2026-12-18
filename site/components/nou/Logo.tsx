"use client";

import { useId } from "react";

// Logo-ul site-ului nou: N4 „Trei tonuri”, ales de Andrei pe 2026-12-17 dintre 22 de variante.
// Două cârlige care se prind unul de altul, în jurul unui pătrat mic: noi și clientul, în jurul afacerii lui
// („build with”). Desenat de noi, numai din forme pline (logo-ul SimplifyWeb e o buclă din linie).
// Același desen e în continut/brand/logo-N4.svg și în app/icon.png, app/apple-icon.png.
// Varianta veche (literele rotunde, în vișiniu) e salvată separat în continut/brand/, pentru TikTok.

const CARLIG = "M3 8a5 5 0 0 1 5-5h11v7.5h-8.5V29H8a5 5 0 0 1-5-5Z";

/** Semnul, fără nume. Pe fundal închis, tonurile se schimbă din CSS (`--lg-1` … `--lg-5`). */
export function Semn({ className = "lg-semn" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" style={{ stopColor: "var(--lg-1, #c23a4e)" }} />
          <stop offset=".5" style={{ stopColor: "var(--lg-2, #8f1729)" }} />
          <stop offset="1" style={{ stopColor: "var(--lg-3, #4a0814)" }} />
        </linearGradient>
      </defs>
      <path className="lg-unu" fill={`url(#${id})`} d={CARLIG} />
      <g className="lg-doi"><path style={{ fill: "var(--lg-4, #b0243a)" }} d={CARLIG} transform="rotate(180 16 16)" /></g>
      <rect style={{ fill: "var(--lg-5, #d9566b)" }} x="13" y="13" width="6" height="6" rx="1.4" />
    </svg>
  );
}

/** Logo-ul (semnul + numele). `mare` = în subsol. */
export function Logo({ mare = false }: { mare?: boolean }) {
  return (
    <span className={mare ? "lg lg-mare" : "lg"}>
      <Semn />buildwithac
    </span>
  );
}
