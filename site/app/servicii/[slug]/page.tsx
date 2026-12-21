import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/components/nou/nou.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { Subsol } from "@/components/nou/Subsol";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { PaginaDeServiciu } from "@/components/nou/servicii/PaginaDeServiciu";

// Paginile de serviciu (stilul B3, varianta A aleasă pe 2026-12-16).
// ca la ghiduri: un slug nelistat așteaptă pagina completă, ca notFound() să dea 404, nu 200
export const ensureStatic = "navigation";
// link-urile sunt <a> obișnuite, deci verificarea „navigare instantanee” din dev nu ne privește
export const instant = false;

export function generateStaticParams() {
  return PAGINI_SERVICII.map((p) => ({ slug: p.slug }));
}

const gaseste = (slug: string) => PAGINI_SERVICII.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = gaseste((await params).slug);
  if (!p) return {};
  return {
    title: `${p.seo.titlu}, ${p.pret.replace(" / ", " pe ")} · buildwithac`,
    description: p.seo.descriere,
    alternates: { canonical: `/servicii/${p.slug}` },
  };
}

export default async function PaginaServiciuRuta({ params }: { params: Promise<{ slug: string }> }) {
  const p = gaseste((await params).slug);
  if (!p) notFound();
  return (
    <div className="n-pagina">
      <Antet activ={p.slug} />
      <main>
        <PaginaDeServiciu p={p} />
        <section className="n-sectiune n-final" id="final">
          {/* key: la trecerea de la un serviciu la altul, formularul pornește cu pastila noului serviciu */}
          <div className="n-w"><Formular key={p.slug} serviciu={p.cheie} /></div>
        </section>
      </main>
      <Subsol />
    </div>
  );
}
