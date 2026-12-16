import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { ComutatorCookie } from "@/components/nou/ComutatorCookie";
import { Formular } from "@/components/nou/Formular";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { PaginaDeServiciu } from "@/components/nou/servicii/PaginaDeServiciu";

// Paginile de serviciu, în lucru (stilul B3, varianta A aleasă pe 2026-12-16). Ascunse: fără indexare.
// ca la ghiduri: un slug nelistat așteaptă pagina completă, ca notFound() să dea 404, nu 200
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return PAGINI_SERVICII.map((p) => ({ slug: p.slug }));
}

const gaseste = (slug: string) => PAGINI_SERVICII.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = gaseste((await params).slug);
  return { title: `buildwithac · ${p?.nume ?? "Serviciu"} (ciornă)`, robots: { index: false, follow: false } };
}

export default async function PaginaServiciuRuta({ params }: { params: Promise<{ slug: string }> }) {
  const p = gaseste((await params).slug);
  if (!p) notFound();
  return (
    <div className="n-pagina">
      <ComutatorCookie />
      <Antet activ={p.slug} />
      <main>
        <PaginaDeServiciu p={p} />
        <section className="n-sectiune n-final" id="final">
          {/* key: la trecerea de la un serviciu la altul, formularul pornește cu pastila noului serviciu */}
          <div className="n-w"><Formular key={p.slug} serviciu={p.cheie} /></div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><span>© 2026 buildwithac</span><span>Ciornă: pagina de serviciu</span></div></footer>
    </div>
  );
}
