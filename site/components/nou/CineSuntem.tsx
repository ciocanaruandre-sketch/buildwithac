"use client";

import { useState, useSyncExternalStore } from "react";
import { CINE_SUNTEM as C } from "./date";

// Doar cât alegem (2026-12-17): 3 variante ale secțiunii „Cine suntem”, `?cine=a|b|c`.
// A „Scrisoarea” (cardul fondatorului, semnat) · B „Vișiniul” (panoul vișiniu cu citatul) · C „Drumul” (de la facultate până azi).
type V = "a" | "b" | "c";
const VARIANTE: { id: V; nume: string }[] = [
  { id: "a", nume: "Scrisoarea" },
  { id: "b", nume: "Vișiniul" },
  { id: "c", nume: "Drumul" },
];

function dinAdresa(): V {
  const m = new URLSearchParams(location.search).get("cine");
  return m === "b" || m === "c" ? m : "a";
}
const faraAbonare = () => () => {};

function Cap({ centrat = false }: { centrat?: boolean }) {
  return (
    <div className={centrat ? "cs-cap cs-centrat" : "cs-cap"}>
      <p className="c-pastila"><i />Cine suntem</p>
      <h2 className="n-cap">
        <span>{C.titlu1}</span> <span className="n-gri">{C.titlu2} <em>{C.cheie}</em></span>
      </h2>
      <p className="cs-intro">{C.intro}</p>
    </div>
  );
}

function Fondator({ semnatura = false }: { semnatura?: boolean }) {
  const f = C.fondator;
  return (
    <>
      {f.text.map((t) => <p key={t}>{t}</p>)}
      {semnatura && <p className="cs-semn" aria-hidden="true">Andrei</p>}
      <p className="cs-nume"><b>{f.nume}</b> <span>{f.rol}</span></p>
    </>
  );
}

export function CineSuntem() {
  const initial = useSyncExternalStore(faraAbonare, dinAdresa, () => "a" as const);
  const [ales, setAles] = useState<V | null>(null);
  const v = ales ?? initial;

  const alege = (id: V) => {
    setAles(id);
    const u = new URL(location.href);
    u.searchParams.set("cine", id);
    history.replaceState(null, "", u);
  };

  return (
    <section className={`n-sectiune cs-sectiune cs-${v}`} id="cine-suntem">
      <div className="cs-comutator" role="group" aria-label="Varianta secțiunii Cine suntem">
        <span>Cine suntem</span>
        {VARIANTE.map((x) => (
          <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => alege(x.id)}>
            {x.id.toUpperCase()} {x.nume}
          </button>
        ))}
      </div>

      {v === "a" && (
        <div className="n-w cs-grila">
          <Cap />
          <article className="cs-card">
            <p className="n-grupa-nume">Fondatorul</p>
            <Fondator semnatura />
          </article>
        </div>
      )}

      {v === "b" && (
        <div className="n-w">
          <Cap />
          <article className="cs-panou">
            <blockquote>
              <p>„{C.fondator.citat}”</p>
            </blockquote>
            <div className="cs-panou-text">
              <Fondator />
            </div>
          </article>
        </div>
      )}

      {v === "c" && (
        <div className="n-w">
          <Cap centrat />
          <div className="cs-drum-grila">
            <ol className="cs-drum">
              {C.drum.map((p, n) => (
                <li key={p.nume} className={n === C.drum.length - 1 ? "acum" : ""}>
                  <i aria-hidden="true" />
                  <b>{p.nume}</b>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
            <article className="cs-card">
              <p className="n-grupa-nume">Fondatorul</p>
              <Fondator />
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
