"use client";

import { useState } from "react";
import { EROU } from "./date";

/** Doar pe ciornă: textul de sub titlu, cu comutator. După ce alege Andrei, rămâne un singur text și fișierul se șterge. */
export function EroText() {
  const [v, setV] = useState(0);
  return (
    <>
      <p className="n-lead">{EROU.texte[v]}</p>
      <div role="group" aria-label="Variante de text" style={{ position: "fixed", left: "50%", bottom: 14, transform: "translateX(-50%)", zIndex: 40, display: "flex", alignItems: "center", gap: 4, padding: 6, borderRadius: 999, background: "#0b0908", color: "#f6efe3", fontSize: 14 }}>
        <span style={{ padding: "0 8px" }}>Text</span>
        {EROU.texte.map((t, n) => (
          <button key={t} type="button" aria-pressed={n === v} onClick={() => setV(n)} style={{ width: 40, height: 40, borderRadius: 999, cursor: "pointer", fontWeight: 650, background: n === v ? "#8a1426" : "transparent", color: "inherit" }}>{n + 1}</button>
        ))}
      </div>
    </>
  );
}
