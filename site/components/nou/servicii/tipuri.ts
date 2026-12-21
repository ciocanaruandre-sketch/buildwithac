import type { CheieServiciu } from "@/lib/contact";

/** O lucrare din „Cum arată”: un concept de site, o captură de flux n8n sau a CRM-ului. Fără link = doar poza. */
export type Lucrare = { nume: string; poza: string; eticheta: string; link?: string };

/** Tot conținutul unei pagini de serviciu. „Site de prezentare” e prima; celelalte 5 folosesc aceeași formă. */
export type PaginaServiciu = {
  slug: string;
  /** pentru Google: titlul (prețul se adaugă singur, din `pret`) și descrierea */
  seo: { titlu: string; descriere: string };
  /** pastila aleasă din oficiu în formular */
  cheie: CheieServiciu;
  /** grupa din lista de servicii, scrisă sus, lângă „Servicii” */
  grupa: string;
  nume: string;
  fraza: string;
  pret: string;
  /** cifrele „pe scurt” (sus pe telefon, în cardul din dreapta pe ecran lat) */
  cifre: { val: string; et: string }[];
  /** a doua parte a titlului „Ce primești.” (din oficiu: „Totul intră în prețul de pornire.”) */
  primestiNota?: string;
  primesti: { titlu: string; text: string }[];
  /** titlul listei de jos (din oficiu: „Ce NU intră.” / „Le ofertăm separat, dacă ai nevoie.”) */
  nuIntraTitlu?: { a: string; b: string };
  nuIntra: string[];
  /** ceva legat de serviciu, explicat separat (la asistent: recepționerul de la telefon) */
  separat?: { titlu: { a: string; b: string }; lista: { titlu: string; text: string }[] };
  pasi: readonly { nume: string; termen: string; text: string }[];
  maiSimplu?: { eticheta?: string; titlu: string; text: string; link: string; linkText?: string };
  /** cu calculatorul de pe homepage (la Automatizări, hotărât pe 2026-12-14) */
  calculator?: boolean;
  /** o simulare animată la „Cum arată” (la asistent, în locul lucrărilor; Andrei, 2026-12-17) */
  simulare?: "asistent";
  lucrari?: { titlu: { a: string; b: string }; lista: readonly Lucrare[] };
  intrebari: { q: string; a: string }[];
  /** ce n-a hotărât încă Andrei; apare pe ciornă într-o casetă vizibilă, ca să fie ales pe bucăți */
  deHotarat?: string[];
};
