"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DE_COMPLETAT } from "./date";

/** Bara de sus: transparentă peste pagină, cu ceață și margine fină după primul scroll. */
export function Antet() {
  const [sus, setSus] = useState(false);
  useEffect(() => {
    const f = () => setSus(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`n-nav${sus ? " sus" : ""}`}>
      <div className="n-nav-in">
        <Link className="n-logo" href="/nou">
          <Image src="/logo.webp" alt="" width={26} height={26} preload />
          buildwithac
        </Link>
        <nav className="n-linkuri" aria-label="Meniu">
          <a href="#servicii">Servicii</a>
          <a href="#promisiuni">Cum lucrăm</a>
          <Link href="/#portofoliu">Portofoliu</Link>
          <Link href="/ghiduri">Ghiduri</Link>
        </nav>
        <a className="n-wa" href={DE_COMPLETAT.whatsapp}>
          <i aria-hidden="true" />WhatsApp
        </a>
        <a className="n-btn n-btn-mic" href="#final">Analiză gratuită</a>
      </div>
    </header>
  );
}
