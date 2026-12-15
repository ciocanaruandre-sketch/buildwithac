"use client";

import { useSyncExternalStore } from "react";

// Comutatorul variantelor de pe /nou (cât alege Andrei). Varianta stă în adresă (?calc=b&form=c),
// ca un link să arate exact ce s-a ales. Se scoate, cu variantele respinse, după alegere.
export type Sectiune = "calc" | "form";
const LITERE = ["a", "b", "c"] as const;
export type Litera = (typeof LITERE)[number];

const EVENIMENT = "nou:varianta";
const asculta = (cb: () => void) => {
  window.addEventListener(EVENIMENT, cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener(EVENIMENT, cb);
    window.removeEventListener("popstate", cb);
  };
};
const citeste = (s: Sectiune): Litera => {
  const v = new URLSearchParams(location.search).get(s);
  return LITERE.find((l) => l === v) ?? "a";
};

export function useVarianta(s: Sectiune): Litera {
  return useSyncExternalStore(asculta, () => citeste(s), () => "a");
}

function alege(s: Sectiune, v: Litera) {
  const u = new URL(location.href);
  u.searchParams.set(s, v);
  history.replaceState(history.state, "", u);
  window.dispatchEvent(new Event(EVENIMENT));
}

const RANDURI: { s: Sectiune; nume: string }[] = [
  { s: "calc", nume: "Calculator" },
  { s: "form", nume: "Formular" },
];

function Rand({ s, nume }: { s: Sectiune; nume: string }) {
  const v = useVarianta(s);
  return (
    <div className="v-rand" role="group" aria-label={nume}>
      <span>{nume}</span>
      {LITERE.map((l) => (
        <button key={l} type="button" aria-pressed={v === l} onClick={() => alege(s, l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

export function Comutator() {
  return (
    <aside className="v-comutator" aria-label="Variante (ciornă)">
      {RANDURI.map((r) => <Rand key={r.s} {...r} />)}
    </aside>
  );
}
