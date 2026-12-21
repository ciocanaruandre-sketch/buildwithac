# Ghidurile pentru firme, bucata 1 (sistemul, lista, pagina) — planul

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un ghid pentru firme se scrie ca MDX cu câmpuri validate și iese pe `/nou/ghiduri/<slug>` în stilul B3, cu lista pe categorii pe `/nou/ghiduri`; tutorialele vechi rămân neatinse.

**Architecture:** Frontmatter-ul primește `tip: "firme" | "tutorial"` (lipsă = tutorial). `lib/ghiduri.ts` încarcă ambele tipuri și dă funcții separate (`tutoriale()`, `ghiduriFirme()`); tot codul vechi trece pe `tutoriale()`, deci site-ul live nu vede ghidurile noi. Rutele noi stau sub `/nou` (fără indexare) până la mutarea finală, care nu e în planul ăsta. Lista și pagina se fac fiecare în 3 variante cu comutator `?v=`; Andrei alege, apoi celelalte se șterg.

**Tech Stack:** Next.js 16 (App Router; citește `site/AGENTS.md` înainte de cod), TypeScript, Zod 4, next-mdx-remote/rsc, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-17-ghiduri-pentru-firme-design.md`

## Global Constraints

- Tot textul în română, cu ș/ț cu virgulă; vocea de echipă („facem”); niciodată „firme mici” / „firmă mică” / „afaceri mici” în textele publice.
- Telefonul întâi: totul se verifică la 390 px; pagina nu alunecă pe orizontală.
- Stilul B3: totul sub `.n-pagina`, variabilele din `components/nou/nou.css` (`--acc #8a1426`, `--fb`, `--mut` etc.), bara de sus `Antet`, subsolul ca pe paginile de serviciu.
- Rutele noi: `robots: { index: false, follow: false }` și titlul cu „(ciornă)” până la mutarea finală.
- Prețul unui serviciu se ia doar din `PAGINI_SERVICII` (`components/nou/servicii/pagini.ts`), câmpul `pret`; nu se scrie de mână în componente.
- Categoriile, în ordinea asta: `Site-uri`, `Prețuri`, `Automatizări`, `Asistent AI`, `CRM`.
- Ghidurile `exemplu: true` nu apar niciodată în producție (regula existentă din `incarcaGhiduri`).
- Nu rula `next build` fără `NEXT_DIST_DIR` cât merge serverul de dev. Serverul pornit pentru Andrei rămâne pornit până verifică el.
- Commit-urile în română, terminate cu `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Comenzile se rulează din `site/`.

## Review Focus

1. Cele 6 tutoriale (fără `tip` în frontmatter) se încarcă, se listează, se verifică și își fac PDF-ul exact ca înainte → test în Task 1.
2. Adresa veche `/ghiduri/<slug-de-ghid-pentru-firme>` dă 404, nu o eroare (ghidurile noi n-au `cuvant`, `imagine`) → test în Task 1 (`tutorialDupaSlug`) și în Task 5 (e2e).
3. Titluri `##` cu diacritice și semne („Cât costă, pe tipuri de site?”) și două titluri identice dau id-uri stabile și unice, iar cuprinsul duce la ele → test în Task 1.
4. Un tabel mai lat decât telefonul se derulează în chenarul lui, pagina nu alunecă în lateral la 390 px → test în Task 5.
5. Un câmp `ghid` stricat sau rău intenționat trimis la `/api/contact` („<script>”, 500 de caractere) e aruncat, iar cererea trece → test în Task 3.

---

### Task 1: Cele două tipuri de ghid în `lib/ghiduri.ts`

**Files:**
- Modify: `site/lib/ghiduri.ts`
- Modify (trec pe tutoriale): `site/app/ghiduri/page.tsx`, `site/app/ghiduri/[slug]/page.tsx`, `site/app/page.tsx`, `site/app/sitemap.ts`, `site/scripts/pdf.ts` (și orice alt apelant găsit cu `grep -rn "toateGhidurile\|ghidDupaSlug\|ghidulNou\|type Ghid\b" site --include=*.ts*`), `site/lib/verificare.ts` (doar tipul: `GhidTutorial`)
- Create fixtures: `site/tests/unit/fixtures/ghiduri-mixte/{t,f1,f2}/index.mdx`, `site/tests/unit/fixtures/ghiduri-firme-invalid/x/index.mdx`
- Test: `site/tests/unit/ghiduri.test.ts`

**Interfaces:**
- Produces:
  - `CATEGORII = ["Site-uri", "Prețuri", "Automatizări", "Asistent AI", "CRM"] as const`; `type Categorie`
  - `type GhidTutorial` = frontmatter-ul de azi + `tip: "tutorial"` + `{ corp; pasi: Pas[]; dosar }` (aceleași câmpuri ca `Ghid` de azi)
  - `type GhidFirme` = `{ tip: "firme"; titlu; slug; descriere; actualizat: Date; publicat: Date; exemplu: boolean; categorie: Categorie; serviciu: string; raspuns: string; titluSeo?: string; intrebari: { q: string; a: string }[]; surse: { nume: string; link: string }[]; inrudite: string[] } & { corp: string; dosar: string; cuprins: Titlu[]; minute: number }`
  - `type Titlu = { id: string; titlu: string }`; `type Ghid = GhidTutorial | GhidFirme`
  - `GhidCard = Omit<GhidTutorial, "corp">` (neschimbat pentru componentele vechi); `faraCorp` rămâne
  - `toateGhidurile(): Ghid[]`, `tutoriale(): GhidTutorial[]`, `ghiduriFirme(): GhidFirme[]` (toate sortate după `publicat`, cel mai nou primul)
  - `tutorialDupaSlug(slug): GhidTutorial | undefined` (înlocuiește `ghidDupaSlug`), `ghidFirmeDupaSlug(slug): GhidFirme | undefined`
  - `idTitlu(titlu: string): string`, `extrageCuprins(corp: string): Titlu[]`, `minuteCitit(corp: string): number`
  - `ghiduriInrudite(g: GhidFirme, toate: GhidFirme[], max = 3): GhidFirme[]`
  - `peCategorii(ghiduri: GhidFirme[]): { categorie: Categorie; ghiduri: GhidFirme[] }[]`
  - `incarcaGhiduri(dosar?, mediu?)` rămâne și întoarce `Ghid[]`

- [ ] **Step 1: Scrie fixture-urile.** `ghiduri-mixte/t`: un tutorial valid **fără** câmpul `tip` (copiat din `fixtures/ghiduri/a`, alt slug/cuvânt). `f1`: `tip: firme`, `categorie: Prețuri`, `serviciu: site-de-prezentare`, `raspuns`, 1 întrebare, `publicat` mai nou decât `t`, corp cu `## Cât costă, pe tipuri de site?`, `## Întrebări` de două ori, un bloc de cod cu `## nu e titlu` înăuntru, ~450 de cuvinte. `f2`: `tip: firme`, `categorie: Site-uri`, `serviciu: landing-page`, `inrudite: [f1]`. `ghiduri-firme-invalid/x`: `tip: firme` cu `serviciu: nu-exista`.

- [ ] **Step 2: Scrie testele care pică**

```ts
describe("tipurile de ghid", () => {
  const toate = incarcaGhiduri(fx("ghiduri-mixte"), dev);
  it("fără tip = tutorial, cu toate câmpurile de azi", () => {
    const t = toate.find((g) => g.slug === "t")!;
    expect(t.tip).toBe("tutorial");
    expect((t as GhidTutorial).pasi.length).toBeGreaterThan(0);
  });
  it("ghidul pentru firme are cuprinsul din ##, fără cele din cod, cu id-uri unice", () => {
    const f1 = toate.find((g) => g.slug === "f1") as GhidFirme;
    expect(f1.cuprins).toEqual([
      { id: "cat-costa-pe-tipuri-de-site", titlu: "Cât costă, pe tipuri de site?" },
      { id: "intrebari", titlu: "Întrebări" },
      { id: "intrebari-2", titlu: "Întrebări" },
    ]);
    expect(f1.minute).toBe(3); // ~450 de cuvinte / 200, rotunjit în sus
  });
  it("serviciu necunoscut oprește încărcarea, cu numele fișierului", () => {
    expect(() => incarcaGhiduri(fx("ghiduri-firme-invalid"), dev)).toThrow(/x[\\/]index\.mdx.*serviciu/s);
  });
  it("cuvântul e unic doar între tutoriale; ghidurile pentru firme n-au cuvânt", () => {
    expect(toate.filter((g) => g.tip === "firme").every((g) => !("cuvant" in g))).toBe(true);
  });
});
it("idTitlu", () => {
  expect(idTitlu("Ce plătești în fiecare an")).toBe("ce-platesti-in-fiecare-an");
  expect(idTitlu("  GEO vs. SEO: diferența!  ")).toBe("geo-vs-seo-diferenta");
});
it("minuteCitit: minimum 1", () => expect(minuteCitit("două cuvinte")).toBe(1));
it("ghiduriInrudite: întâi cele din inrudite, apoi aceeași categorie, fără el însuși, max 3", () => { /* cu f1, f2 */ });
it("peCategorii: în ordinea CATEGORII, fără categorii goale", () => {
  const firme = toate.filter((g): g is GhidFirme => g.tip === "firme");
  expect(peCategorii(firme).map((c) => c.categorie)).toEqual(["Site-uri", "Prețuri"]);
});
```

Plus, în `tests/unit/ghiduri.test.ts`, un test că `tutorialDupaSlug("f1")` e `undefined` când lista conține ghiduri pentru firme (Review Focus 2); dacă funcțiile publice citesc din `DOSAR`, testează pe `incarcaGhiduri(fx("ghiduri-mixte"))` cu o funcție pură `doarTutoriale(ghiduri: Ghid[]): GhidTutorial[]` exportată.

- [ ] **Step 3: Rulează și vezi că pică:** `npx vitest run tests/unit/ghiduri.test.ts` → FAIL (exporturile lipsesc).

- [ ] **Step 4: Implementează.** Schema: `z.preprocess` care pune `tip: "tutorial"` când lipsește, apoi `z.discriminatedUnion("tip", [FrontmatterTutorial, FrontmatterFirme])`; câmpurile comune într-un `Baza`. `titluSeo: z.string().max(60).optional()`, `intrebari: z.array(z.object({ q: z.string(), a: z.string() })).min(1)`, `surse` și `inrudite` cu `.default([])`, `surse[].link: z.url()`. `serviciu` se verifică în `citesteGhid` față de `PAGINI_SERVICII.map((p) => p.slug)` (eroare cu numele fișierului și „serviciu”). `extrageCuprins` lucrează pe `ascundeCodul(corp)`, rândurile `^## (.+)$`, id = `idTitlu`, la repetare sufix `-2`, `-3`. `idTitlu` folosește `normalizeaza` din `lib/cautare.ts`, apoi `[^a-z0-9]+` → `-`, fără `-` la capete. `minuteCitit` = `Math.max(1, Math.ceil(cuvinte / 200))`. `verificaUnice`: slug pe toate, cuvânt doar pe tutoriale. Apelanții vechi trec pe `tutoriale()` / `tutorialDupaSlug()` / `GhidTutorial`; harta site-ului listează doar tutorialele (decizia 2 din spec).

- [ ] **Step 5: Rulează:** `npx vitest run` → PASS (toate, inclusiv testele vechi), `npx tsc --noEmit -p .` → fără erori, `npm run verifica` → cele 6 tutoriale trec ca înainte.

- [ ] **Step 6: Commit**

```bash
git add lib/ghiduri.ts lib/verificare.ts app scripts tests/unit
git commit -m "ghiduri: două tipuri (tutorial, firme); codul vechi vede doar tutorialele"
```

---

### Task 2: Verificarea ghidurilor pentru firme

**Files:**
- Modify: `site/lib/verificare.ts`, `site/scripts/verifica-ghid.ts`
- Create fixtures: `site/tests/unit/fixtures/verificare-firme/...` (după nevoie)
- Test: `site/tests/unit/verificare.test.ts` (există? dacă nu, `verificare-firme.test.ts`)

**Interfaces:**
- Consumes: `GhidFirme`, `ascundeCodul`, `PAGINI_SERVICII`
- Produces: `verificaGhidFirme(g: GhidFirme, o: { slugFirme: string[]; azi?: Date }): Problema[]`; scriptul alege funcția după `g.tip`.

- [ ] **Step 1: Scrie testele care pică.** Pornind de la un `GhidFirme` valid construit în test (fără fișiere), câte un test pe regulă:
  - erori: `exemplu: true`; ș/ț cu sedilă în corp, titlu, descriere, `raspuns`, întrebări; etichetă în afara listei `["Atentie", "Pret", "Calculator", "Pasi"]` (ex. `<Pas>`); `<Pret serviciu="nu-exista" />`; un rând `# ` în corp; niciun `## `; un `## ` cu `` ` ``, `[`, `*` sau `<` (titlurile trebuie să fie text simplu, pentru id); `inrudite` cu un slug care nu e în `slugFirme`; text de umplutură (aceleași `UMPLUTURA`); „firme mici” / „firmă mică” / „afaceri mici” oriunde (corp sau câmpuri), fără diferență de majuscule; `actualizat` în viitor; `publicat` după `actualizat`.
  - avertismente: linia lungă (—); `descriere` > 160; `(titluSeo ?? titlu).length` > 60; `actualizat` mai vechi de 90 de zile; o sumă cu € sau lei scrisă de mână în corp (în afara `<Pret>`): „verifică dacă e prețul nostru la zi sau o cifră cu sursă”.
  - un ghid valid → `[]`.

- [ ] **Step 2:** `npx vitest run tests/unit/verificare*` → FAIL.

- [ ] **Step 3: Implementează `verificaGhidFirme`** în `lib/verificare.ts`, refolosind constantele de acolo (`SEDILA`, `UMPLUTURA`, `ziCalendar`). În script: `slugFirme` = slug-urile ghidurilor `tip: "firme"` încărcate; pentru fiecare ghid ales, `g.tip === "firme" ? verificaGhidFirme(...) : verificaGhid(...)`.

- [ ] **Step 4:** `npx vitest run` → PASS; `npm run verifica` → tutorialele trec ca înainte.

- [ ] **Step 5: Commit** — `git commit -m "verifica: regulile ghidurilor pentru firme"`

---

### Task 3: Rândul „A venit din ghidul” în e-mailul cererii

**Files:**
- Modify: `site/lib/contact.ts`, `site/components/home/useFormularContact.ts`, `site/components/nou/Formular.tsx`
- Test: `site/tests/unit/contact.test.ts`

**Interfaces:**
- Produces: `CerereContact.ghid?: string`; `Formular({ serviciu?, ghid? }: { serviciu?: CheieServiciu; ghid?: string })`; `useFormularContact(implicit?, ghid?)`. CRM-ul nu primește câmpul (`lib/crm.ts` rămâne neschimbat).

- [ ] **Step 1: Teste care pică**

```ts
it("păstrează slug-ul ghidului valid", () => {
  const r = verificaCerere({ ...bun, ghid: "cat-costa-un-site-de-prezentare" });
  expect("cerere" in r && r.cerere.ghid).toBe("cat-costa-un-site-de-prezentare");
});
it.each(["<script>", "A".repeat(81), 42, "cu spatiu"])("aruncă un ghid stricat (%s), cererea trece", (ghid) => {
  const r = verificaCerere({ ...bun, ghid });
  expect("cerere" in r && r.cerere.ghid).toBeUndefined();
});
it("e-mailul are rândul ghidului, doar când există", () => {
  const e = construiesteEmail({ ...cerere, ghid: "cat-costa-un-site-de-prezentare" }, acum);
  expect(e.text).toContain("A venit din ghidul: cat-costa-un-site-de-prezentare");
  expect(e.html).toContain("A venit din ghidul");
  expect(construiesteEmail(cerere, acum).text).not.toContain("ghidul");
});
```

- [ ] **Step 2:** `npx vitest run tests/unit/contact.test.ts` → FAIL.
- [ ] **Step 3: Implementează.** Ghid valid = `/^[a-z0-9-]{1,80}$/`; altfel ignorat, ca `utm`. Rândul vine după „Serviciu” în text și html (escapat). `useFormularContact` adaugă `ghid` la `date` doar dacă e dat.
- [ ] **Step 4:** `npx vitest run` → PASS; `npx tsc --noEmit -p .` → fără erori.
- [ ] **Step 5: Commit** — `git commit -m "contact: e-mailul spune din ce ghid a venit cererea"`

---

### Task 4: Lista `/nou/ghiduri`, în 3 variante

**Files:**
- Create: `site/app/nou/ghiduri/page.tsx`, `site/components/nou/ghiduri/Lista.tsx`, `site/components/nou/ghiduri/ghiduri.css`
- Create content: `site/content/ghiduri/exemplu-firme-pret/index.mdx`, `exemplu-firme-google/index.mdx`, `exemplu-firme-whatsapp/index.mdx` (toate `exemplu: true`, `tip: firme`; categorii Prețuri, Site-uri, Automatizări; titluri care încep cu „Exemplu:”; fiecare cu 3–4 `##`, un tabel lat de 5 coloane, `<Atentie>`, `<Pret serviciu="…" />`, 2 întrebări; fără cifre prezentate ca adevărate în afară de prețurile noastre)
- Delete: `site/components/nou/ghiduri/Biblioteca.tsx`
- Modify: `site/components/nou/Antet.tsx` (link-ul „Ghiduri” → `/nou/ghiduri`)
- Test: `site/tests/e2e/nou-ghiduri.spec.ts`

**Interfaces:**
- Consumes: `ghiduriFirme()`, `peCategorii()`, `Antet`, `Formular`, `Logo`
- Produces: ruta `/nou/ghiduri`; `?v=a|b|c` (implicit `a`)

Variantele (aceleași date; diferă doar așezarea):
- **A „Cuprinsul”**: categoriile ca secțiuni, una sub alta, fiecare ghid un rând ca lista de servicii de pe homepage (`.n-lista` / `.n-rand`): titlu, descriere, „N min”, săgeată.
- **B „Coloanele”**: pe ecran lat, categoriile în 2–3 coloane de carduri text (titlu + descriere); pe telefon, stivuite.
- **C „Filele”**: sus, file cu categoriile („Toate” implicit), lipite la derulare; dedesubt ghidurile filtrate. Filele sunt butoane cu `aria-pressed`.

Comutatorul: ca `cs-comutator` din `bd86f83` (fix sus-dreapta, citit din adresă cu `useSyncExternalStore`, scris cu `history.replaceState`). Sus: eticheta, titlul (`h1`), o propoziție. Jos: puntea spre servicii (`/nou#servicii`) și `<Formular />` în `section#final`. Subsolul ca pe paginile de serviciu, cu „Ciornă: ghidurile”. Link-urile ghidurilor: `/nou/ghiduri/<slug>` (până la Task 5 dau 404, e normal).

- [ ] **Step 1: Test e2e care pică** (390 × 844): pagina are `h1`; fiecare categorie cu ghiduri apare o singură dată, în ordinea `CATEGORII`; fiecare ghid e un link spre `/nou/ghiduri/<slug>`; `?v=c` → clic pe fila „Automatizări” lasă doar ghidurile din categoria ei, „Toate” le aduce înapoi; `document.documentElement.scrollWidth <= innerWidth` la toate trei variantele; `meta[name=robots]` conține `noindex`; `/ghiduri` (lista veche) **nu** conține titlurile „Exemplu:”.
- [ ] **Step 2:** `npx playwright test tests/e2e/nou-ghiduri.spec.ts` → FAIL.
- [ ] **Step 3: Implementează** pagina, cele 3 variante, CSS-ul (telefonul întâi), conținutul de exemplu; șterge `Biblioteca.tsx`; schimbă link-ul din `Antet`.
- [ ] **Step 4:** testul e2e → PASS; `npx playwright test tests/e2e/nou.spec.ts tests/e2e/nou-serviciu.spec.ts tests/e2e/ghiduri.spec.ts` → PASS; `npm run lint` → 0.
- [ ] **Step 5: Commit** — `git commit -m "site-nou: lista ghidurilor pentru firme în 3 variante (A Cuprinsul, B Coloanele, C Filele), cu comutator"`
- [ ] **Step 6: Arată-i lui Andrei.** Pornește `npm run dev` (dacă nu merge deja pe :3000), dă adresa exactă `http://localhost:3000/nou/ghiduri?v=a` (și adresa din rețea pentru iPhone), lasă serverul pornit. `git push` pe `site-nou` pentru previzualizarea Vercel. **Așteaptă alegerea.**
- [ ] **Step 7: După alegere:** șterge celelalte două variante, comutatorul și testele lor; `npx playwright test tests/e2e/nou-ghiduri.spec.ts` → PASS; commit „lista ghidurilor rămâne varianta X”.

---

### Task 5: Pagina unui ghid `/nou/ghiduri/[slug]`, în 3 variante

**Files:**
- Create: `site/app/nou/ghiduri/[slug]/page.tsx`, `site/app/nou/ghiduri/[slug]/opengraph-image.tsx`, `site/components/nou/ghid/PaginaGhid.tsx`, `site/components/nou/ghid/mdx.tsx`, `site/components/nou/ghid/ghid.css`, `site/lib/seo-ghid.ts`
- Test: `site/tests/unit/seo-ghid.test.ts`, `site/tests/e2e/nou-ghid.spec.ts`

**Interfaces:**
- Consumes: `ghidFirmeDupaSlug`, `ghiduriFirme`, `ghiduriInrudite`, `parametriGhiduri`, `idTitlu`, `PAGINI_SERVICII`, `Formular({ serviciu, ghid })`, `Calcul`, `formatData`
- Produces: `jsonLdGhid(g: GhidFirme, url: string): Record<string, unknown>[]` (un `Article` și un `BreadcrumbList`); componentele MDX `h2` (cu `id = idTitlu(text)`; la repetare același sufix ca în `extrageCuprins`, de aceea id-urile vin din `g.cuprins`, în ordine, nu din text), `table` (învelit într-un chenar cu `overflow-x: auto`), `Atentie`, `Pret({ serviciu })` (nume + `pret` + link `/nou/servicii/<slug>`), `Calculator` (= `Calcul`), `Pasi` (listă numerotată stilizată)

Ordinea paginii (din spec): firimiturile (Acasă › Ghiduri › titlu), categoria, `h1`, „De echipa buildwithac · actualizat la {formatData} · {minute} minute de citit”, **răspunsul scurt** evidențiat, cuprinsul „În acest ghid” (din `g.cuprins`), textul MDX, cardul serviciului (nume, `pret`, link), „Întrebări frecvente” (`g.intrebari`, cu `<details>`), „Surse” (dacă există, link-uri cu `rel="noopener"`), „Citește mai departe” (`ghiduriInrudite`), `<Formular serviciu={pagina.cheie} ghid={g.slug} />` în `section#final`.

Variantele:
- **A „Articolul”**: o coloană lată de citit (~68 de caractere), cuprinsul ca o casetă pliabilă sub răspunsul scurt.
- **B „Cuprinsul lateral”**: pe ecran lat, cuprinsul și cardul serviciului lipite într-o coloană alături (stil `sv-a-card`), titlul din cuprins se aprinde la derulare; pe telefon, ca A, plus bara de jos cu prețul (`BaraPret`).
- **C „Fișa”**: răspunsul scurt într-un panou vișiniu (`--panou`), cuprinsul ca pastile orizontale sub el, derulabile pe telefon.

Metadata: `title` = `${g.titluSeo ?? g.titlu} · buildwithac (ciornă)`, `description` = `g.descriere`, `robots` noindex, `openGraph` `type: "article"`. JSON-LD: `<script type="application/ld+json">` cu `jsonLdGhid(g, `${SITE.url}/ghiduri/${g.slug}`)` (adresa finală). `opengraph-image.tsx`: titlul pe fundal `--fb` cu logo-ul N4, cu un font care are ș/ț (verifică vizual pe un titlu cu „ș”, „ț”, „ă”). `export const ensureStatic = "navigation"` și `generateStaticParams` din `parametriGhiduri(ghiduriFirme())`, ca la paginile de serviciu.

- [ ] **Step 1: Test unitar care pică** pentru `jsonLdGhid`: `Article` cu `headline` = titlu, `datePublished`/`dateModified` ISO, `author` și `publisher` = organizația „buildwithac” cu `url` = `SITE.url`, `mainEntityOfPage` = url; `BreadcrumbList` cu 3 elemente (Acasă `SITE.url`, Ghiduri `${SITE.url}/ghiduri`, titlul + url).
- [ ] **Step 2: Test e2e care pică** (390 × 844, pe `exemplu-firme-pret`): `h1` = titlul; răspunsul scurt vizibil înainte de cuprins; fiecare link din cuprins are `href="#<id>"` și există un `h2` cu acel id; clic pe al doilea link → acel `h2` e în ecran; `getByText(<pret-ul din PAGINI_SERVICII pentru site-de-prezentare>)` vizibil; formularul are „Site” ales; `scrollWidth <= innerWidth` pe toate trei variantele (cu tabelul lat); scriptul JSON-LD se parsează; `/nou/ghiduri/nu-exista` → 404; `/ghiduri/exemplu-firme-pret` (ruta veche) → 404 (Review Focus 2).
- [ ] **Step 3:** `npx vitest run tests/unit/seo-ghid.test.ts` și `npx playwright test tests/e2e/nou-ghid.spec.ts` → FAIL.
- [ ] **Step 4: Implementează** ruta, cele 3 variante, componentele MDX, CSS-ul, imaginea OG, JSON-LD.
- [ ] **Step 5:** testele → PASS; `npx vitest run`, `npx tsc --noEmit -p .`, `npm run lint`, `npm run verifica` → fără erori.
- [ ] **Step 6: Commit** — `git commit -m "site-nou: pagina unui ghid pentru firme în 3 variante (A Articolul, B Cuprinsul lateral, C Fișa), cu comutator"`
- [ ] **Step 7: Arată-i lui Andrei** (`http://localhost:3000/nou/ghiduri/exemplu-firme-pret?v=a`, adresa din rețea, `git push`). **Așteaptă alegerea.**
- [ ] **Step 8: După alegere:** șterge celelalte variante și comutatorul; testele → PASS; commit „pagina ghidului rămâne varianta X”.

---

### Task 6: Verificarea de la final și stadiul

**Files:**
- Modify: `docs/progres-brainstorming.md` (secțiunea „DE AICI CONTINUĂM”)

- [ ] **Step 1:** din `site/`: `npx vitest run`, `npx tsc --noEmit -p .`, `npm run lint`, `npm run verifica`, `npx playwright test` → toate trec (sau, la e2e, aceleași eșecuri care existau și înainte, notate cu numele lor).
- [ ] **Step 2:** `grep -rniE "firme mici|firmă mică|afaceri mici" app components content lib` → nimic.
- [ ] **Step 3:** scrie stadiul: bucata 1 gata (variantele alese), urmează bucata 2 (regulile: skill-ul, `standard.md`, `CLAUDE.md`), apoi bucata 3 (cele 4 ghiduri), apoi bucata 4 (subsolul; datele firmei de la Andrei). La mutarea finală: rutele trec la `/ghiduri`, harta site-ului primește ghidurile pentru firme, robots/canonical se schimbă, tutorialele primesc bara și subsolul noi.
- [ ] **Step 4:** commit „stadiul: ghidurile pentru firme, bucata 1 gata” și `git push`.
