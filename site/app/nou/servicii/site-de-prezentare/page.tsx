import type { Metadata } from "next";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { SITE_PREZENTARE as P } from "@/components/nou/servicii/site-de-prezentare";

// Pagina de serviciu „Site de prezentare”, în lucru (stilul B3). Ascunsă: fără indexare.
export const metadata: Metadata = {
  title: `buildwithac · ${P.nume} (ciornă)`,
  robots: { index: false, follow: false },
};

export default function PaginaSite() {
  return (
    <div className="n-pagina">
      <Antet />
      <main>
        <section className="n-sectiune n-final" id="final">
          <div className="n-w"><Formular serviciu={P.cheie} /></div>
        </section>
      </main>
    </div>
  );
}
