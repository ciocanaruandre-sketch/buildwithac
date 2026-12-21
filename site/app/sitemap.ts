import type { MetadataRoute } from "next";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { SITE } from "@/lib/config";
import { ghiduriFirme } from "@/lib/ghiduri";

export default function sitemap(): MetadataRoute.Sitemap {
  const pagini = ["", "/ghiduri", "/confidentialitate", ...PAGINI_SERVICII.map((p) => `/servicii/${p.slug}`)];
  return [
    ...pagini.map((cale) => ({ url: `${SITE.url}${cale}` })),
    ...ghiduriFirme().map((g) => ({ url: `${SITE.url}/ghiduri/${g.slug}`, lastModified: g.actualizat })),
  ];
}
