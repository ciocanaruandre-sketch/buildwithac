import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { normalizeaza } from "./cautare";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";

/** Categoriile ghidurilor pentru firme, în ordinea din listă (scara site → automatizări → CRM). */
export const CATEGORII = ["Site-uri", "Prețuri", "Automatizări", "Asistent AI", "CRM"] as const;
export type Categorie = (typeof CATEGORII)[number];

const Baza = z.object({
  titlu: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  descriere: z.string(),
  actualizat: z.coerce.date(),
  publicat: z.coerce.date(),
  exemplu: z.boolean().default(false),
});

/** Tutorialele AI de până pe 2026-12-17 (rămân online, dar nu mai apar în listă). */
const FrontmatterTutorial = Baza.extend({
  tip: z.literal("tutorial"),
  cuvant: z.string().regex(/^[A-Z0-9]+$/),
  ceGasesti: z.array(z.string()).min(1),
  durata: z.string(),
  nivel: z.enum(["începător", "mediu", "avansat"]),
  unelte: z.array(z.string()),
  imagine: z.string(),
  clip: z.url().optional(),
  pdf: z.boolean().default(false),
});

/** Ghidurile pentru firme (din 2026-12-17): răspund la ce caută un patron pe Google și duc spre un serviciu. */
const FrontmatterFirme = Baza.extend({
  tip: z.literal("firme"),
  categorie: z.enum(CATEGORII),
  serviciu: z.string(),
  raspuns: z.string().min(1),
  titluSeo: z.string().max(60).optional(),
  intrebari: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
  surse: z.array(z.object({ nume: z.string(), link: z.url() })).default([]),
  inrudite: z.array(z.string()).default([]),
});

// fără `tip` = tutorial (cele 6 ghiduri vechi nu-l au)
export const FrontmatterGhid = z.preprocess(
  (d) => (d && typeof d === "object" && !("tip" in d) ? { ...d, tip: "tutorial" } : d),
  z.discriminatedUnion("tip", [FrontmatterTutorial, FrontmatterFirme]),
);

export type Pas = { id: string; titlu: string };
export type Titlu = { id: string; titlu: string };
/** `dosar` = dosarul cu imagini din public/ghiduri (diferă de slug doar la copiile demo). */
export type GhidTutorial = z.infer<typeof FrontmatterTutorial> & { corp: string; pasi: Pas[]; dosar: string };
export type GhidFirme = z.infer<typeof FrontmatterFirme> & { corp: string; dosar: string; cuprins: Titlu[]; minute: number };
export type Ghid = GhidTutorial | GhidFirme;
/** Ce primesc componentele vechi din browser: tutorialul fără textul MDX. */
export type GhidCard = Omit<GhidTutorial, "corp">;
export const faraCorp = (g: GhidTutorial): GhidCard => {
  const card: Partial<GhidTutorial> = { ...g };
  delete card.corp;
  return card as GhidCard;
};

export const doarTutoriale = (ghiduri: Ghid[]): GhidTutorial[] => ghiduri.filter((g): g is GhidTutorial => g.tip === "tutorial");
export const doarFirme = (ghiduri: Ghid[]): GhidFirme[] => ghiduri.filter((g): g is GhidFirme => g.tip === "firme");

export type MediuGhiduri = { productie: boolean; demo?: number };

const DOSAR = path.join(process.cwd(), "content", "ghiduri");

function mediuCurent(): MediuGhiduri {
  return {
    productie: process.env.VERCEL_ENV === "production",
    demo: Number(process.env.DEMO_GHIDURI) || undefined,
  };
}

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

// eticheta deschisă a unui <Pas>, cu atributele ei (un „>” între ghilimele nu o închide)
const ETICHETA_PAS = /<Pas\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;

/** Pașii adevărați (nu cei din cod): unde începe fiecare și titlul lui. */
export function pozitiiPasi(corp: string): { index: number; titlu: string }[] {
  return [...ascundeCodul(corp).matchAll(ETICHETA_PAS)].map((m, i) => {
    // titlul se citește din textul original, la aceleași poziții (ascunderea poate atinge ` din el)
    const original = corp.slice(m.index, m.index + m[0].length);
    const titlu = /\btitlu="([^"]*)"/.exec(original)?.[1];
    if (!titlu) throw new Error(`Pasul ${i + 1} nu are titlu="…" (cu ghilimele duble)`);
    return { index: m.index, titlu };
  });
}

export function extragePasi(corp: string): Pas[] {
  return pozitiiPasi(corp).map((p, i) => ({ id: `pas-${i + 1}`, titlu: p.titlu }));
}

/** Fiecare <Pas> primește id-ul și numărul lui, în ordinea din fișier. */
export function numeroteazaPasii(corp: string): string {
  let rezultat = corp;
  const pozitii = pozitiiPasi(corp);
  // de la coadă spre început, ca inserările să nu mute pozițiile rămase
  for (let i = pozitii.length - 1; i >= 0; i--) {
    const dupa = pozitii[i].index + "<Pas".length;
    rezultat = `${rezultat.slice(0, dupa)} id="pas-${i + 1}" n="${i + 1}"${rezultat.slice(dupa)}`;
  }
  return rezultat;
}

function citesteGhid(dosar: string, nume: string): Ghid {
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
  if (fm.tip === "firme") {
    if (!PAGINI_SERVICII.some((p) => p.slug === fm.serviciu)) {
      throw new Error(`${path.join(nume, "index.mdx")}: serviciu necunoscut „${fm.serviciu}” (unul din: ${PAGINI_SERVICII.map((p) => p.slug).join(", ")})`);
    }
    return { ...fm, corp: content, dosar: nume, cuprins: extrageCuprins(content), minute: minuteCitit(content) };
  }
  let pasi: Pas[];
  try {
    pasi = extragePasi(content);
  } catch (e) {
    throw new Error(`${path.join(nume, "index.mdx")}: ${(e as Error).message}`);
  }
  return { ...fm, corp: content, pasi, dosar: nume };
}

function verificaUnice(ghiduri: Ghid[]) {
  const unic = (lista: string[], ce: string) => {
    const vazute = new Set<string>();
    for (const v of lista) {
      if (vazute.has(v)) throw new Error(`${ce} duplicat: ${v}`);
      vazute.add(v);
    }
  };
  unic(ghiduri.map((g) => g.slug), "Slug");
  // doar tutorialele au cuvânt
  unic(doarTutoriale(ghiduri).map((g) => g.cuvant), "Cuvânt");
}

/** Copii ale tutorialelor până la `total` (serverul de probă cu 15 ghiduri, pentru lista veche). */
function completeazaDemo(ghiduri: GhidTutorial[], total: number): GhidTutorial[] {
  const rezultat = [...ghiduri];
  for (let i = 0; rezultat.length < total && ghiduri.length > 0; i++) {
    const sursa = ghiduri[i % ghiduri.length];
    const k = Math.floor(i / ghiduri.length) + 2;
    rezultat.push({ ...sursa, slug: `${sursa.slug}-${k}`, cuvant: `${sursa.cuvant}${k}` });
  }
  return rezultat;
}

export function incarcaGhiduri(dosar: string = DOSAR, mediu: MediuGhiduri = mediuCurent()): Ghid[] {
  if (!fs.existsSync(dosar)) return [];
  const nume = fs.readdirSync(dosar, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const toate = nume.map((n) => citesteGhid(dosar, n));
  verificaUnice(toate);
  let ghiduri = toate
    .filter((g) => !(mediu.productie && g.exemplu))
    .sort((a, b) => b.publicat.getTime() - a.publicat.getTime());
  // doar tutorialele se copiază: ghidurile pentru firme au lista lor
  if (!mediu.productie && mediu.demo) ghiduri = [...completeazaDemo(doarTutoriale(ghiduri), mediu.demo), ...doarFirme(ghiduri)];
  return ghiduri;
}

// Cache Components cere cel puțin un parametru; „_” nu e niciun ghid, deci duce la 404
export const parametriGhiduri = (ghiduri: { slug: string }[]) =>
  ghiduri.length ? ghiduri.map((g) => ({ slug: g.slug })) : [{ slug: "_" }];

let cache: Ghid[] | undefined;

export function toateGhidurile(): Ghid[] {
  // în dezvoltare citim mereu din nou, ca ghidurile editate să apară fără repornire
  if (process.env.NODE_ENV !== "production") return incarcaGhiduri();
  return (cache ??= incarcaGhiduri());
}

/** Tutorialele: tot ce folosește site-ul vechi (lista, pagina, harta site-ului, PDF-ul). */
export const tutoriale = (): GhidTutorial[] => doarTutoriale(toateGhidurile());
export const ghiduriFirme = (): GhidFirme[] => doarFirme(toateGhidurile());

export function tutorialDupaSlug(slug: string): GhidTutorial | undefined {
  return tutoriale().find((g) => g.slug === slug);
}

export function ghidFirmeDupaSlug(slug: string): GhidFirme | undefined {
  return ghiduriFirme().find((g) => g.slug === slug);
}

export function ghidulNou(): GhidTutorial | undefined {
  return tutoriale()[0];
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
