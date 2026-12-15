"use client";

import { useEffect, useState } from "react";
import { Sageata } from "./Bucati";

/** Pe telefon: bara de jos cu prețul și butonul. Dispare când formularul e pe ecran, ca să nu-i acopere butonul. */
export function BaraPret({ nume, pret }: { nume: string; pret: string }) {
  const [ascuns, setAscuns] = useState(false);
  useEffect(() => {
    const f = document.getElementById("formular");
    if (!f) return;
    const o = new IntersectionObserver(([e]) => setAscuns(e.isIntersecting), { rootMargin: "0px 0px -10% 0px" });
    o.observe(f);
    return () => o.disconnect();
  }, []);
  return (
    <div className={`sv-bara${ascuns ? " ascuns" : ""}`} aria-hidden={ascuns || undefined}>
      <span><small>{nume}</small>{pret}</span>
      <a className="n-btn n-btn-primar n-btn-mic" href="#formular" tabIndex={ascuns ? -1 : undefined}>Cere analiza <Sageata /></a>
    </div>
  );
}
