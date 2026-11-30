# Clarity + bannerul de cookie-uri — planul de implementare

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bannerul „Cookie-uri” (varianta A · Bandă) pe toate paginile site-ului; Microsoft Clarity (`zlur3pmapw`) se încarcă doar după „Accept”; „Setări cookie-uri” în subsol; pagina de confidențialitate spune adevărul despre Clarity.

**Architecture:** Logica acordului e pură, în `site/lib/acord.ts` (localStorage, versiune, expirare). Încărcarea și oprirea Clarity stau în `site/lib/clarity.ts`. O componentă client, `BannerCookie`, montată în `app/layout.tsx`, leagă cele două; subsolul o redeschide printr-un eveniment pe `window`.

**Tech Stack:** Next.js 16 (App Router; citește `site/AGENTS.md` înainte de cod), React, TypeScript, CSS simplu în `components/layout/cadru.css`, Vitest (jsdom), Playwright.

**Spec:** `docs/superpowers/specs/2026-11-30-cookie-clarity-design.md`. Prototipul ales: `prototip/cookie-banner.html` (varianta A, textul „Scurt”).

## Global Constraints

- Ramura `cookie-clarity`, pornită din `main`. În `main` ajunge doar după „da”-ul lui Andrei, cu `npx vitest run`, `npm run verifica`, `npm run lint`, `npx tsc --noEmit -p .` trecute.
- Totul în română, cu ș/ț cu virgulă. Mesajele de commit în română, terminate cu `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `git add` cu fișierele pe nume (nu `git add site`: ar lua `site/perete.png`).
- Textul bannerului, exact: titlul `Cookie-uri`; paragraful `Folosesc cookie-uri Microsoft Clarity pentru a vedea cum este folosit site-ul și pentru a-l îmbunătăți.` urmat de linkul `Detalii` spre `/confidentialitate#cookie-uri`; butoanele `Refuz` (primul) și `Accept`, **identice ca aspect**.
- ID-ul Clarity stă doar în `site/lib/config.ts` (`SITE.clarityId = "zlur3pmapw"`).
- Fără acord, **niciun** request spre `clarity.ms`. Testele nu trimit nimic real la Clarity: orice request spre `**/clarity.ms/**` e interceptat cu `page.route` și primește un JS gol.
- Clarity se încarcă doar pe gazdele `buildwithac.ro`, `www.buildwithac.ro` și `localhost` (nu pe previzualizările `*.vercel.app`, ca vizitele lui Andrei de acolo să nu intre în statistici).
- Fără dependențe noi.

## Review Focus

1. **Testele existente** (homepage, calculator, contact, ghiduri, producție) apasă butoane din partea de jos a ecranului; bannerul le-ar acoperi. Toate pornesc cu acordul deja dat („Refuz”), prin `storageState` (Task 3).
2. **Navigarea privată / localStorage blocat:** `citesteAcord` întoarce `null`, `scrieAcord` nu aruncă; bannerul se închide la click chiar dacă alegerea nu s-a putut salva (Task 1, Task 3).
3. **Retragerea acordului:** după „Accept”, apoi „Setări cookie-uri” → „Refuz”, pagina se reîncarcă și nu mai cere `clarity.ms` (Task 3).
4. **iPhone:** bannerul stă deasupra barei de jos din Safari (`env(safe-area-inset-bottom)`) și nu lățește pagina la 390px (Task 2, Task 3).
5. **PDF-urile ghidurilor** (`npm run pdf`): bannerul are `data-fara-tipar`, deci nu apare la tipar (Task 2; verificat cu `npm run pdf` în Task 4).

---

### Task 1: Logica acordului și încărcarea Clarity

**Files:**
- Modify: `site/lib/config.ts` (adaugă `clarityId: "zlur3pmapw"` în `SITE`)
- Create: `site/lib/acord.ts`
- Create: `site/lib/clarity.ts`
- Test: `site/tests/unit/acord.test.ts`

**Interfaces:**
- Produces (`lib/acord.ts`):
  - `export type Acord = { versiune: number; data: string; statistici: boolean }` (`data` = ISO 8601)
  - `export const CHEIE_ACORD = "buildwithac:acord"`, `export const VERSIUNE_ACORD = 1`, `export const VALABIL_ZILE = 182`
  - `export const EVENIMENT_SETARI = "buildwithac:setari-cookie"` (numele evenimentului de pe `window` care redeschide bannerul)
  - `export function citesteAcord(acum?: Date): Acord | null` — `null` dacă lipsește, nu e JSON valid, nu are forma `Acord`, are altă versiune, e mai vechi de `VALABIL_ZILE` zile față de `acum`, sau localStorage aruncă
  - `export function scrieAcord(statistici: boolean, acum?: Date): Acord` — salvează (prinde excepțiile localStorage) și întoarce acordul
- Produces (`lib/clarity.ts`):
  - `export function clarityPeGazda(gazda: string): boolean` — `true` doar pentru `buildwithac.ro`, `www.buildwithac.ro`, `localhost`
  - `export function pornesteClarity(id: string): void` — o singură dată pe pagină (nu dublează scriptul): creează coada `window.clarity`, adaugă `<script async src="https://www.clarity.ms/tag/<id>">`, apoi `window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" })`
  - `export function opresteClarity(): void` — dacă există `window.clarity`, cheamă `window.clarity("consent", false)` (șterge cookie-urile Clarity, după documentația Microsoft); șterge și `_clck`, `_clsk` cu `path=/`, cu și fără `domain=.<gazda>`; apoi `location.reload()`

- [ ] **Step 1: Pornește ramura**

```bash
git checkout main && git pull && git checkout -b cookie-clarity
```

- [ ] **Step 2: Scrie testele care pică** în `tests/unit/acord.test.ts` (mediul jsdom are `localStorage`; `beforeEach(() => localStorage.clear())`):

```ts
const ZI = 86_400_000, T0 = new Date("2026-12-01T10:00:00Z");
it("fără nimic salvat, nu e acord", () => expect(citesteAcord(T0)).toBeNull());
it("scrie și citește înapoi", () => {
  expect(scrieAcord(true, T0)).toEqual({ versiune: 1, data: T0.toISOString(), statistici: true });
  expect(citesteAcord(T0)?.statistici).toBe(true);
});
it("refuzul se ține minte", () => { scrieAcord(false, T0); expect(citesteAcord(T0)?.statistici).toBe(false); });
it("e valabil 182 de zile, apoi expiră", () => {
  scrieAcord(true, T0);
  expect(citesteAcord(new Date(+T0 + 181 * ZI))).not.toBeNull();
  expect(citesteAcord(new Date(+T0 + 183 * ZI))).toBeNull();
});
it("altă versiune = acord nou", () => {
  localStorage.setItem(CHEIE_ACORD, JSON.stringify({ versiune: 0, data: T0.toISOString(), statistici: true }));
  expect(citesteAcord(T0)).toBeNull();
});
it("ignoră ce nu e JSON sau n-are forma bună", () => {
  for (const v of ["{", "null", "[]", '{"versiune":1}', '{"versiune":1,"data":"x","statistici":true}']) {
    localStorage.setItem(CHEIE_ACORD, v); expect(citesteAcord(T0)).toBeNull();
  }
});
it("fără localStorage nu aruncă", () => {
  const get = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("privat"); });
  const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("privat"); });
  expect(citesteAcord(T0)).toBeNull();
  expect(() => scrieAcord(true, T0)).not.toThrow();
  get.mockRestore(); set.mockRestore();
});
it("Clarity doar pe domeniul site-ului și local", () => {
  for (const g of ["buildwithac.ro", "www.buildwithac.ro", "localhost"]) expect(clarityPeGazda(g)).toBe(true);
  for (const g of ["buildwithac-abc123.vercel.app", "crm.buildwithac.ro", "evil-buildwithac.ro"]) expect(clarityPeGazda(g)).toBe(false);
});
it("pornesteClarity adaugă scriptul o singură dată și trimite acordul", () => {
  pornesteClarity("zlur3pmapw"); pornesteClarity("zlur3pmapw");
  const s = document.querySelectorAll('script[src="https://www.clarity.ms/tag/zlur3pmapw"]');
  expect(s).toHaveLength(1);
  expect((window as any).clarity.q).toContainEqual(["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }]);
});
```

(Coada din `window.clarity.q` ține argumentele ca obiect `arguments`; testul compară cu `Array.from` dacă e nevoie: `(window as any).clarity.q.map((a: IArguments) => Array.from(a))`.)

- [ ] **Step 3: Rulează și vezi că pică**

Run (din `site/`): `npx vitest run tests/unit/acord.test.ts`
Expected: FAIL, modulele `@/lib/acord` și `@/lib/clarity` nu există.

- [ ] **Step 4: Scrie `lib/acord.ts`, `lib/clarity.ts` și `clarityId` în `lib/config.ts`** după interfețele de mai sus. Coada Clarity e cea din fragmentul oficial: `window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); }`. Tipul global: `declare global { interface Window { clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } } }` în `lib/clarity.ts`.

- [ ] **Step 5: Rulează și vezi că trece**

Run: `npx vitest run tests/unit/acord.test.ts` → PASS; apoi `npx vitest run` → toate trec; `npx tsc --noEmit -p .` → fără erori.

- [ ] **Step 6: Commit**

```bash
git add site/lib/config.ts site/lib/acord.ts site/lib/clarity.ts site/tests/unit/acord.test.ts
git commit -m "cookie: acordul ținut minte 6 luni și încărcarea Clarity doar după Accept"
```

---

### Task 2: Bannerul și „Setări cookie-uri” din subsol

**Files:**
- Create: `site/components/layout/BannerCookie.tsx` (`"use client"`)
- Modify: `site/app/layout.tsx` (montează `<BannerCookie />` după `<Analytics />`)
- Modify: `site/components/layout/Footer.tsx` (buton „Setări cookie-uri” după linkul „Confidențialitate”, același aspect ca linkurile din rând)
- Modify: `site/components/layout/cadru.css` (stilurile `.cookie`)

**Interfaces:**
- Consumes: `citesteAcord`, `scrieAcord`, `EVENIMENT_SETARI` (Task 1); `clarityPeGazda`, `pornesteClarity`, `opresteClarity` (Task 1); `SITE.clarityId`.
- Produces: `export function BannerCookie(): JSX.Element | null`; în DOM: `<section className="cookie" aria-label="Cookie-uri" data-fara-tipar>` cu `<h2>Cookie-uri</h2>`, paragraful, linkul `Detalii`, butoanele `Refuz` / `Accept`. Subsolul declanșează `window.dispatchEvent(new Event(EVENIMENT_SETARI))`.

Comportamentul:
- La montare (`useEffect`, nu la randare, ca să nu difere serverul de client): `const a = citesteAcord()`; fără acord → bannerul apare; cu `a.statistici` și `clarityPeGazda(location.hostname)` → `pornesteClarity(SITE.clarityId)`.
- **Accept:** `scrieAcord(true)`, ascunde bannerul, pornește Clarity (dacă gazda e permisă).
- **Refuz:** dacă înainte era `statistici: true` → `scrieAcord(false)` apoi `opresteClarity()` (care reîncarcă pagina); altfel `scrieAcord(false)` și ascunde bannerul.
- `EVENIMENT_SETARI` → bannerul apare din nou (chiar dacă există acord).
- Fără captură de focus, fără fundal întunecat peste pagină (nu e fereastră modală).

Aspectul (din `prototip/cookie-banner.html`, varianta `.vA`):
- `position: fixed; z-index: 90` (peste meniu `.nav` 80, sub meniul de telefon `.mmenu` 99); pe telefon `left/right: 12px; bottom: calc(12px + env(safe-area-inset-bottom))`; colțuri 22px; fundal `rgba(20,15,12,.94)` cu `backdrop-filter: blur(14px)`; margine `1px solid rgba(246,239,227,.12)`; linia de 2px în `var(--grad)` sus (`::before`, 22px de la margini).
- Titlul: Unbounded 600, 15px. Textul: 14px, `#cfc4ba`, linkul subliniat.
- Butoanele: rânduri egale (`flex: 1`), Inter 700 14.5px, transparente, contur `1.5px solid rgba(246,239,227,.55)`, crem, `border-radius: 999px`, `padding: 12px 10px`; `:focus-visible` cu conturul auriu folosit pe site.
- De la 900px lățime: centrat, `width: 760px`, `bottom: 24px`, grilă `1fr 250px`, butoanele în dreapta.
- Intrare: `opacity` + `translateY(16px)` → 0, 0.45s; fără animație la `prefers-reduced-motion: reduce`.

- [ ] **Step 1: Scrie componenta, montarea, butonul din subsol și stilurile**

- [ ] **Step 2: Verifică vizual** cu serverul de dev (`npm run dev`, portul 3000): în Chrome, la 390×844 și la 1440×900, bannerul arată ca varianta A din prototip (cu textul nou). Capturile se arată lui Andrei.

- [ ] **Step 3: Verifică** `npx tsc --noEmit -p .` și `npm run lint` → fără erori.

- [ ] **Step 4: Commit**

```bash
git add site/components/layout/BannerCookie.tsx site/app/layout.tsx site/components/layout/Footer.tsx site/components/layout/cadru.css
git commit -m "cookie: bannerul (varianta Bandă) și „Setări cookie-uri” în subsol"
```

---

### Task 3: Testele în browser și acordul dat pentru testele vechi

**Files:**
- Create: `site/tests/acord-global.ts` (globalSetup Playwright)
- Modify: `site/playwright.config.ts`, `site/playwright.prod.config.ts` (`globalSetup: "./tests/acord-global.ts"`, `use.storageState: "tests/.acord.json"`)
- Modify: `site/.gitignore` (adaugă `/tests/.acord.json`)
- Create: `site/tests/e2e/cookie.spec.ts`

**Interfaces:**
- Consumes: `CHEIE_ACORD`, `VERSIUNE_ACORD` (Task 1); DOM-ul din Task 2 (`section.cookie`, butoanele `Refuz`/`Accept`, butonul „Setări cookie-uri” din `footer`).
- Produces: `tests/acord-global.ts` scrie `tests/.acord.json` (formatul `storageState` Playwright), cu `localStorage[CHEIE_ACORD] = {versiune: VERSIUNE_ACORD, data: <acum>, statistici: false}` pentru originile `http://localhost:3000`, `http://localhost:3001`, `http://localhost:3002`. Data se ia la fiecare rulare, ca să nu expire.

- [ ] **Step 1: Scrie `tests/acord-global.ts`, legăturile din cele două configurații și `.gitignore`**

- [ ] **Step 2: Scrie testele** în `tests/e2e/cookie.spec.ts`, cu `test.use({ storageState: { cookies: [], origins: [] } })` și, în `beforeEach`, `page.route("**/clarity.ms/**", r => { cereri.push(r.request().url()); r.fulfill({ contentType: "text/javascript", body: "" }); })`:

```ts
test("la prima vizită apare bannerul și nu se cere nimic de la Clarity", async ({ page }) => {
  await page.goto("/");
  const b = page.locator("section.cookie");
  await expect(b.getByRole("heading", { name: "Cookie-uri" })).toBeVisible();
  await expect(b).toContainText("Folosesc cookie-uri pentru a vedea cum este folosit site-ul și pentru a-l îmbunătăți.");
  await expect(b.getByRole("link", { name: "Detalii" })).toHaveAttribute("href", "/confidentialitate#cookie-uri");
  await page.waitForTimeout(800);
  expect(cereri).toEqual([]);
});
test("Refuz: bannerul dispare, nu revine la reîncărcare, Clarity nu se încarcă", ...);
  // click Refuz → section.cookie ascuns; page.reload() → tot ascuns; cereri == []
test("Accept: Clarity se încarcă, și la următoarea pagină", ...);
  // click Accept → expect.poll(() => cereri.some(u => u.includes("/tag/zlur3pmapw"))).toBe(true);
  // page.goto("/ghiduri") → bannerul nu apare; scriptul e cerut din nou
test("Setări cookie-uri redeschide bannerul; Refuz după Accept oprește Clarity", ...);
  // Accept → click „Setări cookie-uri” din footer → bannerul e vizibil → Refuz →
  // page.waitForEvent("load") → cereri = [] (golite înainte de Refuz) după 800ms; bannerul nu apare
test("Detalii duce la secțiunea Cookie-uri din confidențialitate", ...);
  // click Detalii → URL /confidentialitate#cookie-uri; heading „Cookie-uri” vizibil (după Task 4)
test("pe telefon bannerul nu lățește pagina și butoanele copertei rămân la îndemână după alegere", ...);
  // doar proiectul mobil: scrollWidth <= 390; după Refuz, „Analiză gratuită” e clickabil (trial click)
test("cu localStorage blocat, bannerul se închide la click", ...);
  // page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("privat"); }; }) → Refuz → ascuns
```

- [ ] **Step 3: Rulează testele noi** — `npx playwright test tests/e2e/cookie.spec.ts --reporter=line` → toate trec, mai puțin „Detalii…” (pică până la Task 4; e în regulă, se notează).

- [ ] **Step 4: Rulează toate testele în browser** — `npx playwright test --reporter=line` → aceleași rezultate ca pe `main` (testele vechi trec cu acordul dat).

- [ ] **Step 5: Commit**

```bash
git add site/tests/acord-global.ts site/playwright.config.ts site/playwright.prod.config.ts site/.gitignore site/tests/e2e/cookie.spec.ts
git commit -m "cookie: testele bannerului; testele vechi pornesc cu acordul dat"
```

---

### Task 4: Pagina de confidențialitate

**Files:**
- Modify: `site/app/confidentialitate/page.tsx`

- [ ] **Step 1: Textul juridic.** Invocă skill-ul `anthropic-skills:legal-advisor-ro` cu: ce face Clarity (din design), cookie-urile documentate de Microsoft (`_clck`, `_clsk` primare; `CLID`, `MUID`, `ANONCHK`, `MR`, `SM` ale Microsoft), temeiul (consimțământ, art. 6(1)(a) GDPR + art. 4 alin. (5) din Legea 506/2004), retragerea din „Setări cookie-uri”, transferul în SUA, masking-ul. Rezultatul se scrie în tonul din `.claude/skills/ghid-nou/standard.md` și i se arată lui Andrei înainte de commit.

- [ ] **Step 2: Modifică pagina:**
  - secțiune nouă `<h2 id="cookie-uri">Cookie-uri</h2>` după „Ce se salvează în browserul tău”, cu: ce înregistrează Clarity (click-uri, derulare, mișcări, înregistrări ale vizitei, cu textul din câmpuri ascuns), cookie-urile și cât durează, că pornesc doar după „Accept”, că alegerea se ține 6 luni în browser (localStorage), cum o schimbi (linkul „Setări cookie-uri” din subsol);
  - la „Ce date și de ce” → „Statistici de trafic”: Vercel Web Analytics (fără cookie-uri) **și** Clarity, doar cu acordul tău;
  - la „Pe ce temei”: consimțământul pentru Clarity;
  - la „Cine mai vede datele”: **Microsoft** (SUA), Clarity; și în fraza cu procesatorii și transferul în SUA;
  - se scoate „Site-ul nu folosește cookie-uri de reclamă sau de urmărire.”;
  - `ACTUALIZAT` = data zilei în care se publică.

- [ ] **Step 3: Rulează** `npx playwright test tests/e2e/cookie.spec.ts tests/e2e/pagini.spec.ts --reporter=line` → toate trec (inclusiv „Detalii…”); `npm run verifica`, `npm run lint`, `npx tsc --noEmit -p .`, `npx vitest run` → trec. `npm run pdf -- <un slug publicat>` → PDF-ul nu conține bannerul (deschide-l și uită-te).

- [ ] **Step 4: Commit și push pe ramură** (Vercel face previzualizarea; Andrei o verifică pe telefon)

```bash
git add site/app/confidentialitate/page.tsx
git commit -m "confidențialitate: Clarity, cookie-urile și cum îți retragi acordul"
git push -u origin cookie-clarity
```

---

### Task 5: Publicarea și Clarity configurat

- [ ] **Step 1: Andrei, în Clarity:** Settings → Masking → **Strict**; Settings → Setup → Advanced settings → **Cookies: oprit** (Clarity așteaptă semnalul de acord, pe care îl trimite site-ul). Opțional: IP-ul lui exclus.
- [ ] **Step 2: La „da”-ul lui Andrei:** unire în `main` (`git checkout main && git merge --no-ff cookie-clarity`), verificările din Global Constraints, `git push`, `vercel ls` până la „Ready”.
- [ ] **Step 3: Verificare live** pe `https://buildwithac.ro` în Chrome: bannerul apare; după „Accept”, în rețea pleacă `clarity.ms/tag/zlur3pmapw` și `clarity.ms/collect`; cookie-urile primare puse (nume + expirare) se compară cu textul din confidențialitate și, dacă diferă, textul se corectează. „Setări cookie-uri” → „Refuz” le șterge. În Clarity, „Verify installation” / prima sesiune apare în ~2 ore.
- [ ] **Step 4: Stadiul** în `docs/progres-brainstorming.md` („DE AICI CONTINUĂM”) și în memorie; ramura `cookie-clarity` ștearsă local și pe GitHub.
