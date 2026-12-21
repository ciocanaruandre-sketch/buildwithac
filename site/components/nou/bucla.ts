"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";
import { useInView } from "motion/react";

// aceeași funcție la fiecare desenare pentru aceeași regulă, altfel React se reabonează mereu
const abonari = new Map<string, (schimba: () => void) => () => void>();
function laSchimbare(regula: string) {
  let abonare = abonari.get(regula);
  if (!abonare) {
    abonare = (schimba) => {
      const m = window.matchMedia(regula);
      m.addEventListener("change", schimba);
      return () => m.removeEventListener("change", schimba);
    };
    abonari.set(regula, abonare);
  }
  return abonare;
}

const REDUS = "(prefers-reduced-motion: reduce)";
/**
 * Mișcare redusă (setarea telefonului). Nu `useReducedMotion` din motion: acela dă alt răspuns la prima desenare în browser
 * decât pe server, iar React arunca pagina primită și o refăcea de la zero.
 */
export function useRedus() {
  return useSyncExternalStore(laSchimbare(REDUS), () => window.matchMedia(REDUS).matches, () => false);
}

/** Adevărat cât elementul se vede, fila e deschisă și mișcarea nu e redusă. */
export function useMerge(ref: RefObject<HTMLElement | null>, cat = 0.35) {
  const [ascuns, setAscuns] = useState(false);
  const vizibil = useInView(ref, { amount: cat });
  const redus = useRedus();

  useEffect(() => {
    const schimba = () => setAscuns(document.hidden);
    document.addEventListener("visibilitychange", schimba);
    return () => document.removeEventListener("visibilitychange", schimba);
  }, []);

  return vizibil && !redus && !ascuns;
}

/** Trece singur de la o etapă la alta (durata fiecăreia în ms) cât `merge`; `alege` sare la o etapă. */
export function useTura(durate: readonly number[], ref: RefObject<HTMLElement | null>) {
  const [i, setI] = useState(0);
  const [tura, setTura] = useState(0);
  const merge = useMerge(ref);

  useEffect(() => {
    if (!merge) return;
    const t = setTimeout(() => {
      setI((x) => (x + 1) % durate.length);
      setTura((x) => x + 1);
    }, durate[i]);
    return () => clearTimeout(t);
  }, [i, tura, merge, durate]);

  const alege = (n: number) => {
    setI(n);
    setTura((x) => x + 1);
  };
  return { i, tura, merge, alege };
}

/** Repornește o animație când intră în ecran și apoi la fiecare `ms`: întoarce un număr care se schimbă (de pus ca `key`). */
export function useBucla(ms: number, ref: RefObject<HTMLElement | null>) {
  const [tura, setTura] = useState(0);
  const merge = useMerge(ref, 0.3);
  useEffect(() => {
    if (!merge) return;
    const start = setTimeout(() => setTura((x) => x + 1), 0); // pornește de la început când intră în ecran
    const t = setInterval(() => setTura((x) => x + 1), ms);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [merge, ms]);
  return tura;
}

const TELEFON = "(max-width: 899px)";

/** Pe telefon, animațiile lungi merg mai repede (cerut de Andrei): întoarce 0.6 pe telefon, 1 altfel. */
export function useViteza() {
  const telefon = useSyncExternalStore(laSchimbare(TELEFON), () => window.matchMedia(TELEFON).matches, () => false);
  return telefon ? 0.6 : 1;
}
