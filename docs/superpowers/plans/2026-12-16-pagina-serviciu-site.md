# Pagina „Site de prezentare” — planul

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** pagina ascunsă `/nou/servicii/site-de-prezentare`, în stilul B3, cu 3 variante de aspect (A Documentul, B Oferta, C Pașii) și comutator `?v=`.

**Architecture:** conținutul paginii stă într-un fișier de date tipizat (`PaginaServiciu`), refolosibil de celelalte 5 servicii. Bucățile comune (ce primești, ce nu intră, pașii, lucrările, întrebările, alte servicii) sunt componente server în `components/nou/servicii/`; fiecare variantă le așază altfel. Pagina citește `searchParams.v` și alege varianta pe server; comutatorul e o listă de linkuri. Formularul B existent primește serviciul ales printr-o proprietate nouă.

**Tech Stack:** Next.js 16 App Router (citește `site/AGENTS.md`: `searchParams` e Promise), TypeScript, CSS în `components/nou/nou.css` (prefix nou `sv-`), Playwright.

**Spec:** `docs/superpowers/specs/2026-12-16-pagina-serviciu-site-design.md`

## Global Constraints
- Prețurile: site de prezentare **de la 450 €**; mentenanță **de la 40 € pe lună**; landing page **de la 300 €**.
- Doar faptele din spec (secțiunea „Structura”); fără cifre, clienți sau recenzii inventate. Plata (avans, rate) NU e hotărâtă: nu apare.
- Română cu ș/ț cu virgulă; voce de echipă („facem”, „noi”); clientul e „tu”.
- `robots: { index: false, follow: false }`; fără link spre pagină din site-ul vechi.
- Întâi la 390px; `document.documentElement.scrollWidth <= 390` pe telefon, în fiecare variantă.
- Lucrările: doar `CONCEPTE` din `components/nou/date.ts`, fiecare marcată „Concept”.

## Review Focus
- `?v=` lipsă sau necunoscut (`?v=x`) → varianta A, fără eroare.
- Bara lipită de jos din A pe telefon nu acoperă butonul de trimitere al formularului (se ascunde când formularul e pe ecran).
- Omul alege altă pastilă în formular → alegerea lui câștigă peste „Site” ales din pagină.
- `prefers-reduced-motion` → nimic nu se mișcă la scroll.
- Linkurile din „Alte servicii” fără pagină încă duc la `#formular` de pe aceeași pagină, nu la 404.

---

### Task 1: Datele paginii și formularul cu serviciul ales

**Files:**
- Create: `site/components/nou/servicii/tipuri.ts`, `site/components/nou/servicii/site-de-prezentare.ts`
- Modify: `site/components/home/useFormularContact.ts`, `site/components/nou/Formular.tsx`
- Create: `site/app/nou/servicii/site-de-prezentare/page.tsx` (doar Formularul, deocamdată)
- Test: `site/tests/e2e/nou-serviciu.spec.ts`

**Interfaces:**
- Produces: `type PaginaServiciu = { slug: string; cheie: CheieServiciu; nume: string; fraza: string; pret: string; termen: string; cifre: { val: string; et: string }[]; primesti: { titlu: string; text: string }[]; nuIntra: string[]; pasi: { nume: string; termen: string; text: string }[]; maiSimplu: { titlu: string; text: string; link: string }; intrebari: { q: string; a: string }[] }` în `tipuri.ts`; `export const SITE_PREZENTARE: PaginaServiciu` în `site-de-prezentare.ts`.
- Produces: `useFormularContact(implicit?: CheieServiciu)` — `serviciu = ales ?? dinLink ?? implicit ?? null`; `Formular({ serviciu }: { serviciu?: CheieServiciu })`.

- [ ] **Step 1: testul care pică** — în `nou-serviciu.spec.ts`, la 390×844: `goto("/nou/servicii/site-de-prezentare")`, așteaptă `#formular[data-hidratat=true]`; `expect(getByRole("button", { name: "Site", exact: true })).toHaveAttribute("aria-pressed", "true")`; clic pe „Automatizări” → ea are `aria-pressed=true`, „Site” `false`.
- [ ] **Step 2:** `npx playwright test tests/e2e/nou-serviciu.spec.ts` → FAIL (404).
- [ ] **Step 3: datele** — `SITE_PREZENTARE` cu: `fraza` „Până la 5 pagini făcute pentru firma ta, cu textele scrise de noi.”; `pret` „de la 450 €”; `termen` „2–3 săptămâni”; `cifre`: 450 € / 2–3 săptămâni / 5 pagini / 30 de zile garanție; `primesti` = cele 9 din spec; `nuIntra` = cele 5 din spec, cu „se ofertează separat”; `pasi` = `PASI` din `date.ts` (refolosit, nu copiat); `maiSimplu` = landing page „de la 300 €”, pentru o singură ofertă sau campanie, `link: "#formular"`; `intrebari`: cât costă (de la 450 €, prețul exact în oferta scrisă, nu crește), cât durează (2–3 săptămâni de la primirea materialelor), cine scrie textele (noi; tu ne spui ce faci și aprobi), al cui e domeniul (pe numele tău), îl văd înainte să plătesc (prima pagină), ce se întâmplă după lansare (30 de zile reparăm gratuit; apoi mentenanța de la 40 €/lună, opțională; fără ea, site-ul stă pe contul tău gratuit Netlify), ce modificări intră (2 runde).
- [ ] **Step 4:** proprietatea `implicit` în hook și `serviciu` în `Formular`; pagina minimă: `Antet`, `<Formular serviciu="site" />` în `section#final`, metadata cu `noindex`.
- [ ] **Step 5:** testul trece; `npx tsc --noEmit -p .` curat.
- [ ] **Step 6:** commit „site-nou: pagina Site de prezentare, datele și formularul cu serviciul ales”.

### Task 2: Bucățile comune + varianta A „Documentul” + comutatorul

**Files:**
- Create: `site/components/nou/servicii/Bucati.tsx` (`Primesti`, `NuIntra`, `Pasi`, `MaiSimplu`, `Lucrari`, `Intrebari`, `AlteServicii`, fiecare `({ p }: { p: PaginaServiciu })`, server), `site/components/nou/servicii/VariantaA.tsx`, `site/components/nou/servicii/Comutator.tsx`
- Modify: `site/app/nou/servicii/site-de-prezentare/page.tsx`, `site/components/nou/nou.css`
- Test: `site/tests/e2e/nou-serviciu.spec.ts`

**Interfaces:**
- Consumes: `SITE_PREZENTARE`, `Formular({ serviciu })`, `GRUPE`, `CONCEPTE`.
- Produces: `Varianta = "a" | "b" | "c"`; `alegeVarianta(v: string | string[] | undefined): Varianta` (implicit „a”) în `Comutator.tsx`; `Comutator({ activ }: { activ: Varianta })`; `VariantaA({ p })`.

- [ ] **Step 1: testele care pică** — (a) `h1` conține „Site de prezentare” și pagina arată „de la 450 €”; (b) „Ce NU intră” listează „Ședințe foto”; (c) cele 3 concepte au fiecare eticheta „Concept”; (d) `?v=x` arată varianta A (`[data-varianta=a]`); (e) la 390px `scrollWidth <= 390`; (f) `<details>` cu „Cât durează?” se deschide la clic și arată „2–3 săptămâni”.
- [ ] **Step 2:** rulează → FAIL.
- [ ] **Step 3:** bucățile + A: o coloană; desktop ≥1024px: grilă `1fr 320px` cu cardul de preț `position: sticky`; telefon: bară fixă jos („de la 450 €” + „Cere analiza” → `#formular`) care primește clasa `ascuns` când `#formular` e în ecran (un mic client `BaraPret.tsx` cu IntersectionObserver). Întrebările ca `<details>`. „Alte servicii”: celelalte rânduri din `GRUPE`, linkul `#formular`. Animații: aceleași clase de apariție deja folosite pe `/nou`, oprite la reduced-motion.
- [ ] **Step 4:** comutatorul jos-stânga, ca cel din sesiunea calculatorului (3 pastile A/B/C, cu `aria-current`); pagina: `const { v } = await searchParams`.
- [ ] **Step 5:** testele trec; tsc curat; previzualizare la 390px și desktop în Chrome.
- [ ] **Step 6:** commit „site-nou: pagina Site de prezentare, varianta A și comutatorul”.

### Task 3: Varianta B „Oferta”

**Files:** Create `site/components/nou/servicii/VariantaB.tsx`; Modify `page.tsx`, `nou.css`; Test `nou-serviciu.spec.ts`.

- [ ] **Step 1: testul care pică** — `?v=b`: `[data-varianta=b]` vizibil; cele 4 cifre (`450 €`, `2–3 săptămâni`, `5 pagini`, `30 de zile`) într-un bloc `.sv-cifre`; „Ce primești” și „Ce NU intră” au același părinte `.sv-fata`; `scrollWidth <= 390`.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3:** sus, după titlu, cele 4 cifre ca rândul de sus al unei oferte (2×2 pe telefon, 4 pe desktop); „primești / nu intră” față în față pe desktop, una sub alta pe telefon; restul bucăților în ordinea din spec.
- [ ] **Step 4:** trece; commit „site-nou: varianta B a paginii de serviciu”.

### Task 4: Varianta C „Pașii”

**Files:** Create `site/components/nou/servicii/VariantaC.tsx`; Modify `page.tsx`, `nou.css`; Test `nou-serviciu.spec.ts`.

- [ ] **Step 1: testul care pică** — `?v=c`: `[data-varianta=c]`; 5 pași în `ol.sv-linie`, în ordinea Apelul → Prima pagină → O încerci → Ajustăm → Predăm; „Ce primești” e în interiorul pasului „Predăm”; `scrollWidth <= 390`.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3:** o linie verticală cu pașii; lângă fiecare pas, bucata lui: Apelul → pe scurt + „Când îți ajunge ceva mai simplu”; Prima pagină → lucrările (conceptele); O încerci → întrebarea despre plată înainte; Ajustăm → „Ce NU intră”; Predăm → „Ce primești” + garanția de 30 de zile. Apoi întrebări, alte servicii, formular.
- [ ] **Step 4:** trece; commit „site-nou: varianta C a paginii de serviciu”.

### Task 5: Legătura de pe homepage, verificarea și urcarea

**Files:** Modify `site/app/nou/page.tsx` (rândul cu `slug === "site-de-prezentare"` → `/nou/servicii/site-de-prezentare`, restul `#final`); Test `nou-serviciu.spec.ts`.

- [ ] **Step 1: testul care pică** — pe `/nou`, clic pe rândul „Site de prezentare” → URL-ul se termină în `/nou/servicii/site-de-prezentare`.
- [ ] **Step 2:** implementează; testul trece.
- [ ] **Step 3:** din `site/`: `npx vitest run`, `npx playwright test tests/e2e/nou.spec.ts tests/e2e/nou-serviciu.spec.ts`, `npm run lint`, `npx tsc --noEmit -p .` — toate curate.
- [ ] **Step 4:** commit „site-nou: rândul Site de prezentare duce la pagina lui”; `git push` pe `site-nou`; Andrei compară variantele pe telefon, pe previzualizare (`…/nou/servicii/site-de-prezentare?v=a|b|c`).
