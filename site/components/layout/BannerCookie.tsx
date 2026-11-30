"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { citesteAcord, scrieAcord, EVENIMENT_SETARI } from "@/lib/acord";
import { clarityPeGazda, clarityPornit, opresteClarity, pornesteClarity } from "@/lib/clarity";
import { SITE } from "@/lib/config";

function pornesteDacaSePoate() {
  if (clarityPeGazda(location.hostname)) pornesteClarity(SITE.clarityId);
}

/** Bannerul de cookie-uri (varianta „Bandă” din prototip/cookie-banner.html). Nu e fereastră modală: nu fură focusul. */
const nimic = () => () => {};

export function BannerCookie() {
  // pe server (și la hidratare) nu e acord de citit: bannerul apare abia în browser
  const faraAcord = useSyncExternalStore(nimic, () => citesteAcord() === null, () => false);
  // ales: a apăsat ceva în vizita asta (contează și când localStorage e blocat); deschis: „Setări cookie-uri”
  const [ales, setAles] = useState(false);
  const [deschis, setDeschis] = useState(false);

  useEffect(() => {
    if (citesteAcord()?.statistici) pornesteDacaSePoate();
    const deschide = () => setDeschis(true);
    window.addEventListener(EVENIMENT_SETARI, deschide);
    return () => window.removeEventListener(EVENIMENT_SETARI, deschide);
  }, []);

  const inchide = () => {
    setAles(true);
    setDeschis(false);
  };

  const accept = () => {
    scrieAcord(true);
    inchide();
    pornesteDacaSePoate();
  };

  const refuz = () => {
    // și după scriptul din pagină: cu localStorage blocat, „Accept” n-a fost salvat, dar Clarity rulează
    const aveaAcord = citesteAcord()?.statistici === true || clarityPornit();
    scrieAcord(false);
    inchide();
    if (aveaAcord) opresteClarity();
  };

  if (!deschis && (ales || !faraAcord)) return null;
  return (
    <section className="cookie" aria-label="Cookie-uri" data-fara-tipar>
      <div>
        <h2>Cookie-uri</h2>
        <p>
          Folosesc cookie-uri Microsoft Clarity pentru a vedea cum este folosit site-ul și pentru a-l îmbunătăți.{" "}
          <Link href="/confidentialitate#cookie-uri">Detalii</Link>
        </p>
      </div>
      <div className="cookie-but">
        <button type="button" onClick={refuz}>Refuz</button>
        <button type="button" onClick={accept}>Accept</button>
      </div>
    </section>
  );
}
