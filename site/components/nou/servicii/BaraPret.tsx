"use client";

import { useEffect, useState } from "react";
import { Sageata } from "./Bucati";

/** Pe telefon: bara de jos cu prețul și butonul. Dispare când formularul sau subsolul e pe ecran, ca să nu le acopere. */
export function BaraPret({ nume, pret }: { nume: string; pret: string }) {
  const [ascuns, setAscuns] = useState(false);
  useEffect(() => {
    const peEcran = new Set<Element>();
    const o = new IntersectionObserver((schimbari) => {
      for (const s of schimbari) if (s.isIntersecting) peEcran.add(s.target); else peEcran.delete(s.target);
      setAscuns(peEcran.size > 0);
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("#formular, .n-subsol").forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, []);
  return (
    <div className={`sv-bara${ascuns ? " ascuns" : ""}`} aria-hidden={ascuns || undefined}>
      <span><small>{nume}</small>{pret}</span>
      <a className="n-btn n-btn-primar n-btn-mic" href="#formular" tabIndex={ascuns ? -1 : undefined}>Cere analiza <Sageata /></a>
    </div>
  );
}
