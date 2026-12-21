import { SITE } from "./config";
import type { GhidFirme } from "./ghiduri";

/** Datele structurate ale unui ghid pentru firme: un Article și firimiturile. `url` = adresa finală a ghidului. */
export function jsonLdGhid(g: GhidFirme, url: string): Record<string, unknown>[] {
  const firma = { "@type": "Organization", name: "buildwithac", url: SITE.url };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.titlu,
      description: g.descriere,
      datePublished: g.publicat.toISOString(),
      dateModified: g.actualizat.toISOString(),
      mainEntityOfPage: url,
      author: firma,
      publisher: firma,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Acasă", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Ghiduri", item: `${SITE.url}/ghiduri` },
        { "@type": "ListItem", position: 3, name: g.titlu, item: url },
      ],
    },
  ];
}

/** „1 minut”, „3 minute”, „20 de minute”. */
export function minuteText(n: number): string {
  if (n === 1) return "1 minut";
  const r = n % 100;
  return r === 0 || r >= 20 ? `${n} de minute` : `${n} minute`;
}
