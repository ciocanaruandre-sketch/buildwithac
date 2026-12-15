import type { CheieServiciu } from "@/lib/contact";

/** Tot conținutul unei pagini de serviciu. „Site de prezentare” e prima; celelalte 5 folosesc aceeași formă. */
export type PaginaServiciu = {
  slug: string;
  /** pastila aleasă din oficiu în formular */
  cheie: CheieServiciu;
  nume: string;
  fraza: string;
  pret: string;
  termen: string;
  /** cele 4 cifre de sus (varianta B) și „pe scurt” */
  cifre: { val: string; et: string }[];
  primesti: { titlu: string; text: string }[];
  nuIntra: string[];
  pasi: readonly { nume: string; termen: string; text: string }[];
  maiSimplu: { titlu: string; text: string; link: string };
  intrebari: { q: string; a: string }[];
};
