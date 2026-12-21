import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { metadateGhidFirme, PaginaGhidFirme } from "@/components/nou/ghid/PaginaGhidFirme";
import { ghidFirmeDupaSlug, ghiduriFirme, parametriGhiduri } from "@/lib/ghiduri";

// un slug nelistat așteaptă pagina completă: altfel pleacă învelișul cu 200, înainte ca notFound() să dea 404
export const ensureStatic = "navigation";
// link-urile sunt <a> obișnuite, deci verificarea „navigare instantanee” din dev nu ne privește
export const instant = false;

export function generateStaticParams() {
  return parametriGhiduri(ghiduriFirme());
}

export async function generateMetadata({ params }: PageProps<"/ghiduri/[slug]">): Promise<Metadata> {
  const g = ghidFirmeDupaSlug((await params).slug);
  return g ? metadateGhidFirme(g) : {};
}

export default async function PaginaGhid({ params }: PageProps<"/ghiduri/[slug]">) {
  const g = ghidFirmeDupaSlug((await params).slug);
  if (!g) notFound();
  return <PaginaGhidFirme g={g} />;
}
