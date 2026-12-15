# Calculatorul și formularul pe `/nou`: planul

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** calculatorul și formularul „analiză gratuită” pe `/nou`, în stilul B3, în 2–3 variante de aspect fiecare, cu un comutator.

**Architecture:** logica formularului se scoate din `components/home/FormularContact.tsx` într-un hook comun, folosit și de formularul vechi, și de cel nou. Calculul rămâne în `lib/calculator.ts`. Componentele noi stau în `components/nou/`; varianta aleasă vine dintr-un context client cu comutator.

**Tech Stack:** Next.js 16 (App Router), React, TypeScript, CSS simplu în `components/nou/nou.css`, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-16-site-nou-calculator-formular-design.md`

## Global Constraints
- Româna cu diacritice cu virgulă (ș, ț). Vocea de echipă: „facem”, „te sunăm”, „scrie-ne”.
- Fără cifre inventate; nota „Estimare prudentă, nu o promisiune. Costul automatizării nu e scăzut din sumă.” rămâne.
- `/` (homepage-ul live) se comportă identic; `tests/e2e/contact.spec.ts` și `home.spec.ts` trec neschimbate.
- Totul sub `.n-pagina`; proiectat întâi la 390 px; pagina nu iese pe lățime.
- Înainte de commit, din `site/`: `npx tsc --noEmit -p .`, `npm run lint`.

## Review Focus
- Omul scrie în „Descriere”, apoi mută cursorul și apasă butonul calculatorului: textul lui nu se suprascrie (testul în Task 3).
- Clic pe „Cere analiza gratuită” din calculator pe `/nou`: ajunge la formular și alege „Automatizări” (Task 3).
- Comutatorul nu acoperă butoanele importante la 390 px și nu apare în producție pe `/` (Task 2, verificare vizuală).
- Trimiterea eșuată pe `/nou`: mesajul arată „scrie-ne pe WhatsApp”/Instagram, nu tace (Task 2).
- Pagina la 390 px nu e mai lată decât ecranul după adăugarea secțiunilor (Task 4).

---

### Task 1: hook-ul comun al formularului

**Files:**
- Create: `site/components/home/useFormularContact.ts`
- Modify: `site/components/home/FormularContact.tsx`

**Interfaces:**
- Produces: `useFormularContact(): { serviciu, alege(c: CheieServiciu), greseli: CampContact[], curata(c), stare: "trimite"|"ok"|"esec"|null, hidratat: boolean, campuri: RefObject<Partial<Record<CampContact, HTMLElement|null>>>, mesajOk: RefObject<HTMLDivElement|null>, trimite(e: FormEvent<HTMLFormElement>): Promise<void>, campAria(c): {aria-invalid, aria-describedby} }`. Conține tot ce e acum în `FormularContact` în afară de JSX: ascultătorii `contact:serviciu` / `contact:calcul`, `?serviciu=`, UTM, fetch-ul, focusul pe mesajul de succes.

- [ ] **Step 1:** mută logica în hook; `FormularContact` păstrează doar JSX-ul și `GRESELI`.
- [ ] **Step 2:** `npx playwright test tests/e2e/contact.spec.ts tests/e2e/home.spec.ts` → toate trec, fără să atingi testele.
- [ ] **Step 3:** tsc + lint, commit `site-nou: logica formularului într-un hook comun`.

### Task 2: formularul nou + comutatorul

**Files:**
- Create: `site/components/nou/Variante.tsx` (context + comutator), `site/components/nou/Formular.tsx`
- Modify: `site/app/nou/page.tsx` (cardul `#final`), `site/components/nou/nou.css`
- Test: `site/tests/e2e/nou.spec.ts`

**Interfaces:**
- Produces: `<VarianteProvider>`; `useVarianta(sectiune: "calc" | "form"): string` (litera variantei, implicit `"a"`); `<Comutator />` fix în colțul de jos, pe două rânduri (Calculator: A B C · Formular: A B C). Starea pornește din `?calc=` și `?form=` și se scrie înapoi în URL (`history.replaceState`), ca Andrei să poată trimite link-ul unei variante.
- `Formular.tsx` folosește `useFormularContact`; textele la plural (greșelile: „Scrie-ne cum te cheamă.”; succes: „Am primit. Mersi!” + „te sunăm în 24–48 de ore”; eșec: „Acum nu merge trimiterea. Încearcă puțin mai târziu sau scrie-ne pe WhatsApp.” cu `DE_COMPLETAT.whatsapp`; legalul: „Folosim numele și telefonul doar ca să te contactăm despre cererea ta.”). Butonul: „Vreau analiza gratuită”. Cardul are `id="formular"`.
- Variantele (de ales vizual): **A** formularul în cardul vișiniu, câmpuri albe; **B** cardul împărțit: textul + promisiunile în stânga, formularul alb în dreapta (pe telefon, unul sub altul); **C** formularul pe pași (1. ce te interesează → 2. nume și telefon → 3. descriere), aceeași trimitere la final.

- [ ] **Step 1: testul** în `tests/e2e/nou.spec.ts`: la 390 px, pe `/nou?form=a|b|c`, completează nume, telefon, „Site”, trimite cu `/api/contact` interceptat (ca în `contact.spec.ts`) → apare „Am primit.”; cu răspuns 500 → mesajul conține „WhatsApp”.
- [ ] **Step 2:** rulează → pică (nu există formularul).
- [ ] **Step 3:** scrie `Variante.tsx`, `Formular.tsx` (A, B, C), CSS-ul, pune-l în `#final`.
- [ ] **Step 4:** `npx playwright test tests/e2e/nou.spec.ts` → trece.
- [ ] **Step 5:** tsc + lint, commit `site-nou: formularul analizei gratuite, 3 variante`.

### Task 3: calculatorul nou

**Files:**
- Create: `site/components/nou/Calcul.tsx`
- Modify: `site/app/nou/page.tsx` (după `<Automatizari />`), `site/components/nou/nou.css`
- Test: `site/tests/e2e/nou.spec.ts`

**Interfaces:**
- Consumes: `calcul`, `LIMITE`, `textCalcul` din `lib/calculator.ts`; `useVarianta("calc")`. La butonul „Cere analiza gratuită”, trimite `contact:serviciu` = `"automatizari"` și `contact:calcul` = `textCalcul(v)`, link spre `#formular`.
- Titlul: „Cât poți câștiga dacă nu mai faci totul *manual?*” (`n-cap`, două tonuri). Cele 4 cursoare și etichetele din `Calculator.tsx`.
- Variantele: **A** bonul de casă (alb, perforat) lângă cursoare; **B** panoul vișiniu cu suma mare animată (numărul crește când muți cursorul) și defalcarea dedesubt; **C** foaie de calcul simplă: rânduri „ce pierzi azi → ce recuperezi”, cu totalul jos.

- [ ] **Step 1: testele** (390 px, fiecare variantă): mutând cursorul „Cereri” la 5 se schimbă suma; clic pe butonul calculatorului → „Automatizări” are `aria-pressed="true"` și „Descriere” conține „Din calculator:”; dacă „Descriere” are deja „Am o clinică.”, după clic rămâne „Am o clinică.”.
- [ ] **Step 2:** rulează → pică.
- [ ] **Step 3:** scrie `Calcul.tsx` (A, B, C) și CSS-ul.
- [ ] **Step 4:** testele trec.
- [ ] **Step 5:** tsc + lint, commit `site-nou: calculatorul, 3 variante`.

### Task 4: verificarea vizuală și previzualizarea

- [ ] **Step 1:** în Chrome, `/nou` într-un cadru de 390 px: fiecare variantă, captură; `scrollWidth === clientWidth` pentru document.
- [ ] **Step 2:** la 1280 px: aceeași verificare.
- [ ] **Step 3:** `npx vitest run`, `npx playwright test tests/e2e/contact.spec.ts tests/e2e/home.spec.ts tests/e2e/nou.spec.ts` → trec.
- [ ] **Step 4:** push pe `site-nou`; Andrei alege pe iPhone. Variantele respinse se șterg într-un commit separat, după alegere.
