import { EROU } from "@/components/nou/date";
import { MARIME_OG } from "@/lib/imagine";
import { imagineOg } from "@/lib/imagine-og";

// Imaginea paginilor care nu au una a lor (prima pagină, serviciile, lista ghidurilor).
export const alt = "buildwithac: site-uri, automatizări și CRM pentru firme";
export const size = MARIME_OG;
export const contentType = "image/png";

export default function Imagine() {
  return imagineOg(EROU.eticheta, EROU.titlu1, { text: EROU.titlu2, cheie: EROU.cheie });
}
