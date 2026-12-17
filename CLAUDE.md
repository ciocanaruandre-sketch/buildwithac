# buildwithac — regulile proiectului

## Proiectul
Site-ul contului **@buildwithac.ai** (TikTok și Instagram), live pe `https://buildwithac.ro`. **Homepage-ul vinde colaborarea cu firme** (portofoliu → servicii → calculator → formularul „analiză gratuită”); **Ghidurile** (`/ghiduri`) sunt pentru patronii de firme (din 2026-12-17): răspund la ce caută pe Google înainte să cumpere și duc spre serviciul potrivit. Tutorialele AI stau doar pe TikTok și Instagram; cele 6 vechi rămân online la aceleași adrese, dar nu mai apar în listă.
Două drumuri: Google → ghidul → serviciul → formularul; clip sau reclamă → homepage → formularul de analiză. În clipuri nu se pun link-uri (risc de ban pe TikTok).
Pe homepage **nu se inventează** cifre, clienți sau recenzii; calculatorul e o estimare prudentă (părțile luate în calcul sunt în `site/lib/calculator.ts`). CRM-ul e și în portofoliu, și serviciu (primul la Servicii); regulile lui în `servicii/` vin mai târziu.
Publicul site-ului: patroni de firme de servicii (cafenele, saloane, clinici, imobiliare); pe rețele, și oameni care învață AI. Expresia „firme mici” nu apare nicăieri public. Vin mai ales **de pe telefon**: totul se proiectează întâi la ~390px.
- Documentul de design (aprobat): `docs/superpowers/specs/2026-10-22-site-buildwithac-design.md`
- **Stadiul:** `docs/progres-brainstorming.md`. La începutul sesiunii citește secțiunea „DE AICI CONTINUĂM”.

## Limba
Totul în **română, cu diacritice cu virgulă** (ș, ț), niciodată cu sedilă (ş, ţ). `npm run verifica` prinde sedila în ghiduri.

## Lucrul cu Andrei
- Judecă **vizual**: orice schimbare de aspect se arată în browser sau în previzualizare, nu se descrie.
- Când sunt mai multe variante, le face comparabile în browser, cu un comutator. Andrei alege, apoi poate cere „încă câteva în stilul X”.
- Ia decizii pe bucăți și amână ce nu știe încă. Nu-l forța să decidă tot odată.
- Are o limită de folosire Claude. **Anunță pașii grei înainte** (fișiere mari, subagenți, build-uri lungi) și spune cât consumă.
- La final de sesiune salvează stadiul în `docs/progres-brainstorming.md`, ca să reluăm de acolo.
- Extensia Chrome nu deschide `file://`. Prototipurile se servesc cu `python -m http.server 8765` din `prototip/`.

## Ce NU e referință
- Ghidurile PDF vechi și stilul „editorial crem” din `C:\Instagram Content Pipeline`.
- Postările tăiate cu roșu din `Exemple/` (template-ul cu foc și fum).
- Orice arată „făcut cu AI”: șablon generic, gradient mov, carduri identice.

## Sistemul vizual
Cinematic: întunecat, fotografii de atmosferă, cuvinte-cheie în italic în gradientul logo-ului, accente de colaj (hârtie, bandă adezivă, scris de mână). Animații la scroll cu GSAP.

| Rol | Valoare |
|---|---|
| fundal `ink` | `#0b0908` |
| text / hârtie `cream` | `#f6efe3` |
| text secundar `muted` | `#a99d92` |
| auriu / portocaliu / roșu / vișiniu | `#ffb52e` / `#f26a21` / `#e53222` / `#7a0e0e` |
| gradientul logo-ului | `linear-gradient(90deg, #ffb52e, #f26a21 45%, #e53222)` |

Fonturile: **Unbounded** (titluri), **Inter** (text), **Instrument Serif** italic (cuvinte-cheie în gradient), **Caveat** (scris de mână), **Anton** (secțiunea de e-mail), **JetBrains Mono** (prompturi, cod). Fără Shrikhand. Rămân 6 fonturi (decizia lui Andrei).
Homepage-ul: referința e chiar site-ul (designul: `docs/superpowers/specs/2026-11-25-homepage-vanzari-design.md`); `prototip/index.html` e depășit. Prototipurile încă valabile: `prototip/ghid.html` (varianta 3e, „pași în caiet”), `prototip/ghiduri.html` (aranjarea B, „Colaj”).

## Ghidurile
Standardul complet (cititorul, prețurile, componentele, tonul) e în `.claude/skills/ghid-nou/standard.md`; designul, în `docs/superpowers/specs/2026-12-17-ghiduri-pentru-firme-design.md`. Un ghid nou se face **doar** prin skill-ul `ghid-nou`; subiectele, în ordine, stau în `continut/ghiduri/subiecte.md`. Prețurile noastre apar în ghiduri doar prin `<Pret>` (din paginile de serviciu); orice altă cifră are sursă sau e marcată ca estimare. Tonul se aplică și textelor de pe site:
1. „tu”, ca un prieten care a mai trecut prin asta;
2. fraze scurte, fără introduceri goale;
3. afirmații sigure; dacă ceva e nesigur, spune de ce;
4. orice termen tehnic e explicat la prima apariție;
5. fără exagerări de reclamă: ce face, cât durează, cât costă;
6. butoanele și meniurile cu numele exact de pe ecran;
7. fără semnele textului făcut cu AI (lista e în `standard.md`).

Nu se inventează clienți, cifre, recenzii sau notițe „greșeala mea”. O capcană reală devine „Atenție”.

## Verificarea ghidurilor
Fără testare cap-coadă (decizia lui Andrei). Claude verifică singur tot ce se poate fără conturile lui Andrei: link-urile, cifrele din afară (pe site-ul oficial, azi), numele butoanelor. În ghid scrie „actualizat la [data]”. Testarea riguroasă rămâne pentru produsele plătite.

## Publicarea
1. Ramura `ghid/<slug>`, pornită din `site-nou` cât există ramura asta (ghidurile ies odată cu site-ul nou), apoi din `main`. **Pe ramura publică nu ajung niciodată ghiduri neterminate.**
2. Claude cercetează, îi arată lui Andrei structura, apoi scrie `site/content/ghiduri/<slug>/index.mdx` (note și surse în `continut/ghiduri/<slug>/note.md`).
3. Lucrează cu Andrei pe text.
4. `git push`: Vercel face o previzualizare, pe care Andrei o verifică pe telefon.
5. La „Publică”: verificările, apoi unirea în ramura de bază, apoi push.

Pașii exacți sunt în `.claude/skills/ghid-nou/publicare.md`; actualizarea celor 6 tutoriale vechi (cu PDF), în `tutoriale-vechi.md`, alături. Înainte de orice unire în `main`, rulează din `site/`: `npx vitest run`, `npm run verifica`, `npm run lint`.

## Ce se poate copia de la alții
Subiectul și ideea, da. Textul și designul, cuvânt cu cuvânt, nu.

## Portofoliul
Doar munca lui Andrei. Site-urile-concept sunt marcate clar „Concept”.

## Lucrul pentru clienți
- Toate serviciile pentru clienți se lucrează de aici. Regulile fiecărui serviciu stau în `servicii/<serviciu>/` (gata: `site-uri/`, `automatizari/`, `wordpress/` pentru site-urile WordPress pe care clientul le are deja). Sesiunile 1 la 1 nu mai sunt serviciu (2026-12-12).
- Fiecare client are `clienti/<slug>/`: `fisa.md` și `jurnal.md` intră în git; `materiale/` și `site/cod/` **nu** (`.gitignore`).
- Codul fiecărui site e un depozit separat (`site-<slug>`, privat), pornit din `servicii/site-uri/sablon/` cu `porneste.mjs`. Clientul nu vede niciodată codul buildwithac.
- Datele personale ale clienților (persoana de contact, e-mailul ei) stau doar în CRM și în `materiale/`; în fișă intră doar ce se publică.
- Automatizările rulează în contul n8n Cloud al clientului; Andrei intră ca Member. `node servicii/automatizari/client-activ.mjs <slug>` leagă `n8n-mcp` de **un singur** client (`.mcp.json`); înainte de orice scriere în n8n, verifică că serverul încărcat e `n8n-<slug>`. `.mcp.json`, `.chei.env`, `fluxuri/` și PDF-urile clienților **nu** intră în git.
- Skill-urile: `client-nou` (mereu primul) → `site-client` (la „doar site-ul”, `predare-site`) sau `automatizare-client` (la „doar automatizarea”, `predare-automatizare`).

## Codul
- Aplicația e în `site/` (Next.js 16, App Router, TypeScript, Tailwind, GSAP + Lenis). **Înainte de cod Next.js, citește `site/AGENTS.md`**: versiunea are API-uri noi.
- Domeniul, e-mailurile, link-urile sociale și operatorul de date stau **doar** în `site/lib/config.ts`.
- Ghidurile sunt fișiere MDX în `site/content/ghiduri/<slug>/index.mdx`, iar imaginile lor în `site/public/ghiduri/<slug>/`. Frontmatter-ul e validat de `site/lib/ghiduri.ts`. Ghidurile `exemplu: true` nu apar niciodată în producție.
- Comenzile (din `site/`):

| Comandă | Ce face |
|---|---|
| `npm run dev` | serverul local, pe portul 3000 |
| `npx vitest run` | testele unitare |
| `npx playwright test` | testele în browser (pornesc singure serverele de dev) |
| `npm run e2e:prod` | build de producție + testele de producție (~2 min) |
| `npm run verifica -- <slug> [--ciorna]` | verifică un ghid (`--ciorna`: capturile lipsă sunt doar avertismente); fără slug, toate cele adevărate |
| `npm run pdf -- <slug>` | face PDF-ul ghidului în `public/pdf/` și afișează link-ul |
| `npx tsc --noEmit -p .` | verificarea tipurilor (prinde ce nu prinde vitest) |

- Nu rula `next build` fără `NEXT_DIST_DIR` cât merge serverul de dev: strică dosarul `.next` al acestuia.
- GitHub: `ciocanaruandre-sketch/buildwithac` (privat). `main` = site-ul public. Previzualizările Vercel cer conectare.
- Mesajele de commit sunt în română și se termină cu `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Unde sunt lucrurile
| Ce | Unde |
|---|---|
| Site-ul | `site/` |
| Notele și sursele ghidurilor (la tutorialele vechi: carusele, transcrieri) | `continut/ghiduri/<slug>/` |
| Subiectele ghidurilor pentru firme, în ordine | `continut/ghiduri/subiecte.md` |
| Clipurile lui Andrei / de inspirație (ignorate în git) | `continut/clipuri/`, `continut/inspiratie/` |
| Lista de idei de postări (doar pe rețele) | `continut/idei.md` |
| PDF-urile ghidurilor, pentru Andrei (`<slug>.pdf`, ignorate în git) | `PDF ghiduri/` (le pune `npm run pdf`) |
| Skill-urile | `.claude/skills/ghid-nou/`, `.claude/skills/idei/` |
| Site-urile-concept (pagini statice, cu `noindex`) | `site/public/concepte/<slug>/`, resursele comune în `_comun/` |
| Sursele pozelor din concepte | `continut/concepte/surse-poze.md` |
| Prototipurile | `prototip/` |
| Montajul imaginii hero | `prototip/montaj/` (`compose.py`; pașii în `docs/progres-brainstorming.md`) |
| Logo-ul | site-ul nou: N4 în `site/components/nou/Logo.tsx` și `continut/brand/logo-N4.svg`; cel vechi (literele rotunde) în `C:\Instagram Content Pipeline\buildwithacai\brand\`, recolorat în vișiniu în `continut/brand/` (pentru TikTok) |
| Planurile și specificația | `docs/superpowers/` |
| Serviciile pentru clienți (regulile, pașii) | `servicii/` |
| Șablonul site-urilor pentru clienți | `servicii/site-uri/sablon/` |
| Automatizările: regulile, modelele de fluxuri, generatorul de PDF-uri, `client-activ.mjs` | `servicii/automatizari/` |
| Site-urile WordPress existente: regulile și pașii | `servicii/wordpress/` |
| Clienții (fișa, jurnalul; codul site-ului e git separat) | `clienti/` |
