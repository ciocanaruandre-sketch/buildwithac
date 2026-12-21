import { ghidFirmeDupaSlug, ghiduriFirme, parametriGhiduri } from "@/lib/ghiduri";
import { imagineOg } from "@/lib/imagine-og";

// Imaginea unui ghid, când cineva îi trimite link-ul; adresa ei e pusă în metadateGhidFirme.
export function generateStaticParams() {
  return parametriGhiduri(ghiduriFirme());
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const g = ghidFirmeDupaSlug((await params).slug);
  if (!g) return new Response(null, { status: 404 });
  return imagineOg(`Ghid · ${g.categorie}`, g.titlu);
}
