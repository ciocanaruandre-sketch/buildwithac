"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { EVENIMENT_SETARI } from "@/lib/acord";

// Doar cât alegem (2026-12-16): 3 variante ale bannerului de cookie-uri pe paginile noi, `?cookie=a|b|c`.
// Bannerul e cel din layout (components/layout/BannerCookie.tsx); aici doar îi schimbăm aspectul, prin html[data-cookie].
// A „Cardul” (alb, în colț) · B „Bara” (sticlă, pe toată lățimea) · C „Vișiniu” (panoul vișiniu al site-ului).
type V = "a" | "b" | "c";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Card" },
  { id: "b", nume: "Bara" },
  { id: "c", nume: "Vișiniu" },
];

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("cookie");
  return m === "b" || m === "c" ? m : "a";
}
const faraAbonare = () => () => {};

export function ComutatorCookie() {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;

  useEffect(() => {
    document.documentElement.dataset.cookie = v;
    return () => { delete document.documentElement.dataset.cookie; };
  }, [v]);

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("cookie", id);
    history.replaceState(null, "", u);
    window.dispatchEvent(new Event(EVENIMENT_SETARI));
  };

  return (
    <div className="ck-comutator" role="group" aria-label="Varianta bannerului de cookie-uri">
      <span>Cookie-uri</span>
      {VARIANTE.map((x) => (
        <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
          {x.id.toUpperCase()} {x.nume}
        </button>
      ))}
    </div>
  );
}
