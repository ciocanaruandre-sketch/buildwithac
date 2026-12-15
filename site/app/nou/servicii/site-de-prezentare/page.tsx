import type { Metadata } from "next";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { SITE_PREZENTARE as P } from "@/components/nou/servicii/site-de-prezentare";
import { PaginaDeServiciu } from "@/components/nou/servicii/PaginaDeServiciu";

// Pagina de serviciu „Site de prezentare”, în lucru (stilul B3, varianta A aleasă pe 2026-12-16). Ascunsă: fără indexare.
export const metadata: Metadata = {
  title: `buildwithac · ${P.nume} (ciornă)`,
  robots: { index: false, follow: false },
};

export default function PaginaSite() {
  return (
    <div className="n-pagina">
      <Antet />
      <main>
        <PaginaDeServiciu p={P} />
        <section className="n-sectiune n-final" id="final">
          <div className="n-w"><Formular serviciu={P.cheie} /></div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><span>© 2026 buildwithac</span><span>Ciornă: pagina de serviciu</span></div></footer>
    </div>
  );
}
