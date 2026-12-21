import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { normalizeaza } from "./cautare";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";

/** Categoriile ghidurilor pentru firme, în ordinea din listă (scara site → automatizări → CRM). */
export const CATEGORII = ["Site-uri", "Prețuri", "Automatizări", "Asistent AI", "CRM"] as const;
export type Categorie = (typeof CATEGORII)[number];

/** Ghidurile pentru firme: răspund la ce caută un patron pe Google și duc spre un serviciu. */
export const FrontmatterGhid = z.object({
  tip: z.literal("firme"),
  titlu: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  descriere: z.string(),
  actualizat: z.coerce.date(),
  publicat: z.coerce.date(),
  exemplu: z.boolean().default(false),
  categorie: z.enum(CATEGORII),
  serviciu: z.string(),
  raspuns: z.string().min(1),
  titluSeo: z.string().max(60).optional(),
  intrebari: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
  surse: z.array(z.object({ nume: z.string(), link: z.url() })).default([]),
  inrudite: z.array(z.string()).default([]),
});

export type Titlu = { id: string; titlu: string };
export type GhidFirme = z.infer<typeof FrontmatterGhid> & { corp: string; cuprins: Titlu[]; minute: number };

export type MediuGhiduri = { productie: boolean };

const DOSAR = path.join(process.cwd(), "content", "ghiduri");

const mediuCurent = (): MediuGhiduri => ({ productie: process.env.VERCEL_ENV === "production" });

/** Înlocuiește blocurile de cod și codul inline cu spații, ca pozițiile din text să rămână aceleași. */
export function ascundeCodul(corp: string): string {
  const spatii = (m: string) => m.replace(/[^\n]/g, " ");
  const text = corp.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, spatii);
  // codul inline se ascunde doar în text: un ` din atributele unei etichete (titlu="…") rămâne
  const eticheta = /<[A-Za-z](?:"[^"]*"|'[^']*'|[^>"'])*>?/y;
  const cod = /`[^`\n]*`/y;
  let rezultat = "";
  for (let i = 0; i < text.length; ) {
    eticheta.lastIndex = cod.lastIndex = i;
    const e = text[i] === "<" ? eticheta.exec(text) : null;
    const c = !e && text[i] === "`" ? cod.exec(text) : null;
    const bucata = e?.[0] ?? c?.[0] ?? text[i];
    rezultat += c ? spatii(bucata) : bucata;
    i += bucata.length;
  }
  return rezultat;
}

function citesteGhid(dosar: string, nume: string): GhidFirme {
  const fisier = path.join(dosar, nume, "index.mdx");
  const { data, content } = matter(fs.readFileSync(fisier, "utf8"));
  const rezultat = FrontmatterGhid.safeParse(data);
  if (!rezultat.success) {
    throw new Error(`Frontmatter invalid în ${path.join(nume, "index.mdx")}: ${z.prettifyError(rezultat.error)}`);
  }
  if (rezultat.data.slug !== nume) {
    throw new Error(`Slug-ul „${rezultat.data.slug}” nu se potrivește cu numele dosarului „${nume}”.`);
  }
  const fm = rezultat.data;
  if (!PAGINI_SERVICII.some((p) => p.slug === fm.serviciu)) {
    throw new Error(`${path.join(nume, "index.mdx")}: serviciu necunoscut „${fm.serviciu}” (unul din: ${PAGINI_SERVICII.map((p) => p.slug).join(", ")})`);
  }
  return { ...fm, corp: content, cuprins: extrageCuprins(content), minute: minuteCitit(content) };
}

export function incarcaGhiduri(dosar: string = DOSAR, mediu: MediuGhiduri = mediuCurent()): GhidFirme[] {
  if (!fs.existsSync(dosar)) return [];
  const nume = fs.readdirSync(dosar, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  return nume
    .map((n) => citesteGhid(dosar, n))
    .filter((g) => !(mediu.productie && g.exemplu))
    .sort((a, b) => b.publicat.getTime() - a.publicat.getTime());
}

// Cache Components cere cel puțin un parametru; „_” nu e niciun ghid, deci duce la 404
export const parametriGhiduri = (ghiduri: { slug: string }[]) =>
  ghiduri.length ? ghiduri.map((g) => ({ slug: g.slug })) : [{ slug: "_" }];

let cache: GhidFirme[] | undefined;

export function ghiduriFirme(): GhidFirme[] {
  // în dezvoltare citim mereu din nou, ca ghidurile editate să apară fără repornire
  if (process.env.NODE_ENV !== "production") return incarcaGhiduri();
  return (cache ??= incarcaGhiduri());
}

export function ghidFirmeDupaSlug(slug: string): GhidFirme | undefined {
  return ghiduriFirme().find((g) => g.slug === slug);
}

/** Id-ul unui titlu: fără diacritice, litere mici, cratime între cuvinte. */
export function idTitlu(titlu: string): string {
  return normalizeaza(titlu).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Titlurile `##` adevărate (nu cele din cod), cu id-uri unice: la repetare, -2, -3. */
export function extrageCuprins(corp: string): Titlu[] {
  const folosite = new Map<string, number>();
  return [...ascundeCodul(corp).matchAll(/^## (.+)$/gm)].map((m) => {
    const titlu = corp.slice(m.index + 3, m.index + m[0].length).trim();
    const baza = idTitlu(titlu);
    const n = (folosite.get(baza) ?? 0) + 1;
    folosite.set(baza, n);
    return { id: n === 1 ? baza : `${baza}-${n}`, titlu };
  });
}

/** Minutele de citit, la 200 de cuvinte pe minut, fără cod; cel puțin 1. */
export function minuteCitit(corp: string): number {
  const cuvinte = ascundeCodul(corp).match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(cuvinte / 200));
}

/** „Citește mai departe”: întâi cele din `inrudite`, apoi din aceeași categorie; fără ghidul însuși. */
export function ghiduriInrudite(g: GhidFirme, toate: GhidFirme[], max = 3): GhidFirme[] {
  const alese = g.inrudite.map((s) => toate.find((x) => x.slug === s)).filter((x): x is GhidFirme => Boolean(x));
  const dinCategorie = toate.filter((x) => x.categorie === g.categorie);
  const rezultat: GhidFirme[] = [];
  for (const x of [...alese, ...dinCategorie]) {
    if (x.slug !== g.slug && !rezultat.some((r) => r.slug === x.slug)) rezultat.push(x);
  }
  return rezultat.slice(0, max);
}

/** Ghidurile grupate pe categorii, în ordinea CATEGORII; categoriile goale nu apar. */
export function peCategorii(ghiduri: GhidFirme[]): { categorie: Categorie; ghiduri: GhidFirme[] }[] {
  return CATEGORII.map((categorie) => ({ categorie, ghiduri: ghiduri.filter((g) => g.categorie === categorie) })).filter((c) => c.ghiduri.length);
}
