import type { Metadata } from "next";
import { Suspense } from "react";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { SITE_PREZENTARE as P } from "@/components/nou/servicii/site-de-prezentare";
import { alegeVarianta, Comutator } from "@/components/nou/servicii/Comutator";
import { VariantaA } from "@/components/nou/servicii/VariantaA";
import { VariantaB } from "@/components/nou/servicii/VariantaB";
import { VariantaC } from "@/components/nou/servicii/VariantaC";

// Pagina de serviciu „Site de prezentare”, în lucru (stilul B3). Ascunsă: fără indexare.
// Trei variante de aspect cu ?v=a|b|c, până alege Andrei.
export const metadata: Metadata = {
  title: `buildwithac · ${P.nume} (ciornă)`,
  robots: { index: false, follow: false },
};

const CALE = `/nou/servicii/${P.slug}`;
type Cautare = Promise<Record<string, string | string[] | undefined>>;

/** `?v=` se citește la cerere (cacheComponents), deci stă într-un Suspense; până atunci se vede varianta A. */
async function Varianta({ cautare }: { cautare: Cautare }) {
  const v = alegeVarianta((await cautare).v);
  return (
    <>
      {v === "a" && <VariantaA p={P} />}
      {v === "b" && <VariantaB p={P} />}
      {v === "c" && <VariantaC p={P} />}
      <Comutator activ={v} cale={CALE} />
    </>
  );
}

export default function PaginaSite({ searchParams }: { searchParams: Cautare }) {
  return (
    <div className="n-pagina">
      <Antet />
      <main>
        <Suspense fallback={<VariantaA p={P} />}>
          <Varianta cautare={searchParams} />
        </Suspense>
        <section className="n-sectiune n-final" id="final">
          <div className="n-w"><Formular serviciu={P.cheie} /></div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><span>© 2026 buildwithac</span><span>Ciornă: pagina de serviciu</span></div></footer>
    </div>
  );
}
