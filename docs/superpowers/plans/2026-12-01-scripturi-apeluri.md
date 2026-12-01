# Scripturile de apel: planul

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Patru scripturi de apel (la rece, cald, analiza, închiderea), obiecțiile și fișa de pregătire, în `servicii/vanzari/`, plus o pagină locală care le arată pe etape în timpul apelului.

**Architecture:** Textul stă doar în fișiere markdown (`servicii/vanzari/scripturi/*.md`), împărțite în etape cu titluri `## 01 Deschiderea`. Un modul ES fără dependențe (`etape.mjs`) împarte un fișier în etape și transformă un subset mic de markdown în HTML; îl folosesc și testele (Node), și pagina (`apel.html`, în browser). Pagina se servește cu `python -m http.server`.

**Tech Stack:** markdown, JavaScript ES modules fără dependențe, `node:test`, HTML/CSS static, Python `http.server`.

**Spec:** `docs/superpowers/specs/2026-12-01-scripturi-apeluri-design.md`

## Global Constraints

- Română cu diacritice cu virgulă (ș, ț), niciodată ș/ț cu sedilă (ş, ţ).
- Andrei vorbește la singular: fără „colegul meu”, „closer”, „echipa noastră”.
- Fără manipulare (fără „nu te interesează să faci bani?”, urgență falsă, „cum te face asta să te simți?”), fără Vocaroo/înregistrare.
- Fără clienți, cifre sau recenzii inventate; la „Ce clienți ați mai avut?”: „Sunteți printre primii”, apoi portofoliul și conceptele.
- „Dumneavoastră” în replici; o notă la început: treci pe „tu” dacă o face omul.
- Prețurile exacte: site „de la 200 €”, automatizări „de la 400 €”, plata o dată + mentenanța lunară opțională; mentenanța: `[mentenanța: suma de hotărât]`; domeniul „~14,52 € pe an”; n8n Cloud „20 € pe lună la plata anuală, 24 € la plata lunară”; AI-ul „plătit pe folosire, prin API”, fără abonamente.
- Duratele: apelul la rece 5–7 min, cel cald 5–10 min, analiza ~20–30 min la site și ~45 min la automatizări (Google Meet, ecran partajat), închiderea 10 min.
- Tonul din `.claude/skills/ghid-nou/standard.md` (inclusiv lista semnelor textului făcut cu AI).
- Commit-urile în română, terminate cu `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Totul pe ramura `scripturi-apeluri`; în `main` doar la „da”-ul lui Andrei.
- Fișierele noi cu LF.

## Formatul unui script (îl folosesc toate fișierele)

- `# Titlul` pe primul rând, apoi un paragraf de intro (durata, scopul, nota „tu/dumneavoastră”).
- Fiecare etapă: `## NN Titlul` (două cifre). Obiecțiile și fișa folosesc `## Titlu` fără număr.
- Primul rând al etapei: `*Scop: …*`.
- Ce spune Andrei: citat (`> „…”`).
- Ramurile: elemente de listă care încep cu `→` (`- → Dacă spune „de toate”: …`).
- Ce notează: paragraf care începe cu `**Notezi:**`.
- Locurile de completat: între paranteze drepte (`[Nume]`, `[observația]`).

## Review Focus

1. **Pagina deschisă din `file://` sau fără server** (Chrome blochează `fetch`): pagina arată un mesaj clar cu comanda de pornire, nu o pagină goală. → Task 5, verificare în browser.
2. **Fișiere salvate cu CRLF** (Windows, editate de Andrei în Notepad): etapele se împart la fel. → Task 1, testul `imparteEtape cu CRLF`.
3. **Text cu `<`, `&` sau ghilimele** (de exemplu „<200 €”): apare ca text, nu strică pagina. → Task 1, testul `mdInHtml escapează HTML`.
4. **Text înainte de primul `##`** (intro-ul): nu se pierde, apare deasupra etapelor. → Task 1, testul `imparteEtape păstrează intro-ul`.
5. **O etapă lungă pe un laptop de 1366×768:** meniul etapelor și butonul de obiecții rămân la vedere, doar textul etapei se derulează. → Task 5, verificare în browser la 1366×768.

---

### Task 1: Împărțirea în etape și markdown-ul

**Files:**
- Create: `servicii/vanzari/etape.mjs`
- Test: `servicii/vanzari/etape.test.mjs`

**Interfaces:**
- Produces:
  - `imparteEtape(md: string) => { titlu: string, intro: string, etape: { cod: string, titlu: string, corp: string }[] }`: `titlu` din `# …`; `intro` = textul dintre `#` și primul `##`; `cod` = cele două cifre sau `""`; `corp` = textul etapei, fără titlu, fără spații la capete.
  - `mdInHtml(md: string) => string`: subsetul: paragrafe, `###`, liste `- ` (un nivel), citate `> `, `**…**`, `*…*`, `` `…` ``, `[…]` → `<mark>[…]</mark>`. Escapează `& < > "` înainte de orice.
  - `SCRIPTURI: { fisier: string, nume: string }[]`, în ordinea: `apel-rece.md` „La rece”, `apel-cald.md` „Cald”, `apel-analiza.md` „Analiza”, `apel-inchidere.md` „Închiderea”, `obiectii.md` „Obiecții”, `fisa-pregatire.md` „Fișa”. Fișierele stau în `servicii/vanzari/scripturi/`.

- [ ] **Step 1: Scrie testele care pică**

```js
test("imparteEtape împarte după ## NN", () => {
  const r = imparteEtape("# Cald\n\nIntro.\n\n## 01 Deschiderea\n\nA\n\n## 02 Situația\n\nB\n");
  assert.equal(r.titlu, "Cald");
  assert.deepEqual(r.etape, [{ cod: "01", titlu: "Deschiderea", corp: "A" }, { cod: "02", titlu: "Situația", corp: "B" }]);
});
test("imparteEtape păstrează intro-ul", () => assert.equal(imparteEtape("# T\n\nIntro scurt.\n\n## 01 X\n\nY").intro, "Intro scurt."));
test("imparteEtape cu CRLF", () => assert.deepEqual(imparteEtape("# T\r\n\r\n## 01 X\r\n\r\nY\r\n").etape, [{ cod: "01", titlu: "X", corp: "Y" }]));
test("imparteEtape fără număr", () => assert.deepEqual(imparteEtape("# O\n\n## „E scump”\n\nZ").etape, [{ cod: "", titlu: "„E scump”", corp: "Z" }]));
test("mdInHtml: citat, listă, bold, loc de completat", () => {
  assert.equal(mdInHtml("> „Bună ziua, [Nume]”"), "<blockquote><p>„Bună ziua, <mark>[Nume]</mark>”</p></blockquote>");
  assert.equal(mdInHtml("- → Da\n- → Nu"), "<ul><li>→ Da</li><li>→ Nu</li></ul>");
  assert.equal(mdInHtml("**Notezi:** suma"), "<p><strong>Notezi:</strong> suma</p>");
  assert.equal(mdInHtml("*Scop: cine ești*"), "<p><em>Scop: cine ești</em></p>");
});
test("mdInHtml escapează HTML", () => assert.equal(mdInHtml("sub <200 € & \"tu\""), "<p>sub &lt;200 € &amp; &quot;tu&quot;</p>"));
test("mdInHtml: două paragrafe", () => assert.equal(mdInHtml("A\n\nB"), "<p>A</p><p>B</p>"));
```

- [ ] **Step 2: Rulează și verifică că pică**

Run: `node --test servicii/vanzari/etape.test.mjs`
Expected: FAIL, `Cannot find module …/etape.mjs`

- [ ] **Step 3: Scrie `etape.mjs`** cu cele trei exporturi de mai sus. Normalizează întâi `\r\n` → `\n`. Fără `import` de la Node (modulul rulează și în browser).

- [ ] **Step 4: Rulează și verifică că trec**

Run: `node --test servicii/vanzari/etape.test.mjs`
Expected: PASS, 7 teste

- [ ] **Step 5: Commit**

```bash
git add servicii/vanzari/etape.mjs servicii/vanzari/etape.test.mjs
git commit -m "vânzări: împărțirea scripturilor în etape"
```

---

### Task 2: Verificarea legală

**Files:**
- Create: `servicii/vanzari/README.md` (doar secțiunea „Ce spune legea” acum; restul în Task 4)

- [ ] **Step 1: Invocă skill-ul `anthropic-skills:legal-advisor-ro`** cu întrebările: (a) apelurile de vânzare făcute de un om (nu automate) către numerele publice ale firmelor de pe Google Maps, SRL și PFA/II (unde numărul e al unei persoane): ce cer GDPR și Legea 506/2004; (b) ce trebuie spus la începutul apelului; (c) ce faci la „nu mă mai sunați” (lista de opoziție, cât timp o păstrezi); (d) ce poți nota în CRM despre o firmă sunată la rece și cât timp; (e) ce cere înregistrarea unui apel (doar informativ, nu înregistrăm acum).
- [ ] **Step 2: Scrie răspunsurile** în `servicii/vanzari/README.md`, secțiunea `## Ce spune legea`, cu „verificat la 2026-12-01” și sursele. Ce trebuie spus pe apel ajunge ca regulă scurtă, folosită în Task 3.
- [ ] **Step 3: Arată-i lui Andrei rezumatul** (3–5 rânduri). Dacă ceva schimbă designul (de exemplu, PFA-urile nu se sună), oprește-te și întreabă.
- [ ] **Step 4: Commit** — `git add servicii/vanzari/README.md` · `vânzări: ce spune legea despre apelurile la rece`

---

### Task 3: Apelul cald, apelul la rece și fișa de pregătire

**Files:**
- Create: `servicii/vanzari/scripturi/apel-cald.md`, `servicii/vanzari/scripturi/apel-rece.md`, `servicii/vanzari/scripturi/fisa-pregatire.md`
- Create: `servicii/vanzari/scripturi.test.mjs`

**Interfaces:**
- Consumes: `imparteEtape`, `SCRIPTURI` din Task 1; regula legală din Task 2.

- [ ] **Step 1: Scrie testele care pică.** În `scripturi.test.mjs`, un obiect `ETAPE` cu titlurile așteptate (cod + titlu) și teste generale care trec prin toate fișierele existente din `SCRIPTURI`:

```js
const ETAPE = {
  "apel-cald.md": ["00 Înainte de apel", "01 Deschiderea", "02 Situația", "03 Ziua lui", "04 Problema", "05 Ce a încercat", "06 Viitorul", "07 Rezumatul și prețul", "08 Programarea", "09 După apel"],
  "apel-rece.md": ["00 Înainte de apel", "01 Deschiderea", "02 Câteva întrebări", "03 Rezumatul și prețul", "04 Programarea", "05 Situațiile speciale", "06 După apel"],
  "fisa-pregatire.md": ["De unde iau datele", "Fișa de copiat", "Observația"],
};
// pentru fiecare fișier din ETAPE: etapele = exact lista (`${cod} ${titlu}`.trim())
test("fără sedilă", …)            // niciun /[şţŞŢ]/ în niciun script
test("fără echipă sau manipulare", …) // niciun /colegul meu|closer|echipa noastră|Vocaroo|nu (te|vă) interesează să faceți? bani|cum (te|vă) face asta să (te|vă) simți/i
test("prețurile la apelurile scurte", …) // apel-cald și apel-rece conțin „200 €” și „400 €”
test("ramura cu modelul de site", …)     // apel-rece conține „de încercat”
test("fiecare etapă numerotată are scopul", …) // corpul fiecărei etape cu cod începe cu „*Scop:”
```

- [ ] **Step 2: Rulează și verifică că pică**

Run: `node --test servicii/vanzari/scripturi.test.mjs`
Expected: FAIL, fișierele lipsesc

- [ ] **Step 3: Scrie `apel-cald.md`** după spec (secțiunea „2. Apelul cald”), cu întrebările lui Andrei în ordinea lor, în formatul de mai sus. Deschiderea are două ramuri: formular și reclamă/postare. „03 Ziua lui” are ramura „de toate”. „04 Problema” are concretizarea pe cele cinci probleme din spec și întrebările calculatorului (câte cereri pe săptămână primesc răspuns târziu, câte programări rămân fără client, cât aduce un client). „07” are rezumatul, intervalul de preț și „cine decide”. Analogia cu doctorul, ca ramură la „de ce mă întrebați asta?”. „09 După apel”: scorul 1–5 la începutul notiței („Scor 4 · …”), notițele în CRM în ordinea etapelor.
- [ ] **Step 4: Scrie `apel-rece.md`** după spec („1. Apelul la rece”): „00” trimite la `fisa-pregatire.md`; „01” are observația, permisiunea și regula legală din Task 2; „02” are 3–4 întrebări scurtate din apelul cald; „04” are ramura opțională „Vreți să vă fac o schiță? (de încercat)”; „05” are angajatul, „de unde aveți numărul?”, „nu mă interesează” (o întrebare, apoi încheie; „nu mă mai sunați” → regula din Task 2), cel mult două încercări; „06” ca la cald, sursa `cold_calling`.
- [ ] **Step 5: Scrie `fisa-pregatire.md`**: de unde iei datele (Maps: stele, recenzii, program, poze; site-ul pe telefon; Instagram/Facebook), un șablon de copiat în CRM și 4–5 exemple de observații pentru cafenea, salon, clinică, imobiliare (formulate ca observații, fără cifre inventate).
- [ ] **Step 6: Rulează și verifică că trec**

Run: `node --test "servicii/vanzari/*.test.mjs"`
Expected: PASS, toate testele

- [ ] **Step 7: Commit** — `git add servicii/vanzari/scripturi servicii/vanzari/scripturi.test.mjs` · `vânzări: apelul cald, apelul la rece și fișa de pregătire`

---

### Task 4: Analiza, închiderea, obiecțiile și README-ul

**Files:**
- Create: `servicii/vanzari/scripturi/apel-analiza.md`, `servicii/vanzari/scripturi/apel-inchidere.md`, `servicii/vanzari/scripturi/obiectii.md`
- Modify: `servicii/vanzari/README.md`, `servicii/vanzari/scripturi.test.mjs`
- Modify: `servicii/site-uri/README.md` și `servicii/automatizari/README.md` (pasul 2 „Telefonul” trimite la `servicii/vanzari/`)

- [ ] **Step 1: Adaugă în `ETAPE` și testele noi** (pică):

```js
"apel-analiza.md": ["00 Înainte de apel", "01 Unde rămăseserăm", "02 Cum lucrează azi", "03 Cifrele lui", "04 Ce aș face eu", "05 Ce primește oricum", "06 Prețul", "07 Pasul următor", "08 După apel"],
"apel-inchidere.md": ["00 Înainte de apel", "01 Deschiderea", "02 Întrebările lui", "03 Decizia", "04 După „da”", "05 După „nu”"],
"obiectii.md": ["„N-am timp acum”", "„Trimiteți-mi pe mail”", "„Am un nepot care face site-uri”", "„E scump”", "„Mă mai gândesc”", "„Clienții mei vor să vorbească cu un om”", "„Ce clienți ați mai avut?”"],
test("costurile separate în analiză", …) // apel-analiza conține „14,52 €”, „20 €”, „24 €”, „API”, „[mentenanța: suma de hotărât]”
test("fără clienți inventați", …)        // obiectii conține „Sunteți printre primii”
test("README-ul are drumul și legea", …) // README conține „## Drumul” și „## Ce spune legea”
```

- [ ] **Step 2: Rulează și verifică că pică** — `node --test "servicii/vanzari/*.test.mjs"` → FAIL la cele noi
- [ ] **Step 3: Scrie `apel-analiza.md`** după spec („3. Apelul lung”). „00”: fișa din apelul scurt, linkul Meet, calculatorul de pe buildwithac.ro deschis, conceptul sau demo-ul cel mai apropiat. „02” are două ramuri: site / automatizări. „06”: intervalul, costurile separate (valorile din Global Constraints), mentenanța cu argumentul din `servicii/automatizari/README.md` („automatizările se strică singure…”). „07”: site → 2–3 variante + propunerea; automatizări → propunerea PDF în 1–2 zile; programează închiderea pe loc.
- [ ] **Step 4: Scrie `apel-inchidere.md`**: „04 După „da”” → skill-ul `client-nou` și formularul Tally (`tally.so/r/Qo1xzg` site, `tally.so/r/M1X8qg` automatizări); „05 După „nu”” → întreabă de ce, notează motivul în CRM, fără insistență.
- [ ] **Step 5: Scrie `obiectii.md`**: pentru fiecare, 2–4 rânduri: ce înseamnă de obicei, ce răspunzi (citat), o întrebare cu care continui.
- [ ] **Step 6: Completează `README.md`**: `## Drumul` (desenul din spec), cum se folosește pagina (comanda de pornire, Task 5), prețurile, „după fiecare apel”, ce e deschis (mentenanța, schița de site).
- [ ] **Step 7: Pasul 2 din cele două README-uri ale serviciilor** trimite la `servicii/vanzari/README.md`.
- [ ] **Step 8: Rulează** `node --test "servicii/vanzari/*.test.mjs"` → PASS
- [ ] **Step 9: Commit** — `vânzări: analiza, închiderea, obiecțiile`

---

### Task 5: Pagina de apel, 2–3 variante cu comutator

**Files:**
- Create: `servicii/vanzari/apel.html` (CSS și JS în același fișier; JS-ul importă `./etape.mjs`)

**Interfaces:**
- Consumes: `imparteEtape`, `mdInHtml`, `SCRIPTURI` (Task 1); fișierele din `scripturi/`.

- [ ] **Step 1: Scrie pagina.** Comun tuturor variantelor: fila fiecărui script din `SCRIPTURI`; etapele cu codul și titlul; săgețile ← → trec la etapa următoare; tasta `O` sau un buton deschide obiecțiile peste etapă; intro-ul deasupra; `<mark>` evidențiat; scriptul ales și etapa în `location.hash` (`#apel-cald/04`), ca reîncărcarea să nu piardă locul. Dacă `fetch` pică: mesajul „Pornește serverul: `python -m http.server 8765` din `servicii/vanzari/`, apoi deschide http://localhost:8765/apel.html”. Sistemul vizual din `CLAUDE.md` (fundalul `ink`, textul `cream`, Unbounded/Inter/Instrument Serif/Caveat, fonturile din Google Fonts).
- [ ] **Step 2: Cele trei variante**, alese cu un comutator în colț (`?v=a|b|c`):
  - **A „Prompter”:** o singură etapă pe ecran, text mare, etapele ca bandă sus.
  - **B „Cuprins lipit”:** tot scriptul pe o pagină care se derulează, cuprinsul fix în stânga, etapa curentă luminată.
  - **C „Caiet”:** etapele ca foi de hârtie lipite cu bandă (accentele de colaj), una deschisă, celelalte strânse.
- [ ] **Step 3: Verifică în browser** (extensia Chrome, `python -m http.server 8765` din `servicii/vanzari/`): fiecare variantă la 1366×768 și 1920×1080; o etapă lungă nu împinge meniul afară din ecran (Review Focus 5); deschis fără server → mesajul (Review Focus 1); `#apel-cald/04` deschide etapa 04.
- [ ] **Step 4: Commit** — `vânzări: pagina de apel, trei variante`
- [ ] **Step 5: Arată-i lui Andrei** cele trei variante în browser. El alege (sau cere „încă una în stilul X”).

---

### Task 6: Varianta aleasă, corecturile lui Andrei, finalul

**Files:**
- Modify: `servicii/vanzari/apel.html`, scripturile, `CLAUDE.md`, `docs/progres-brainstorming.md`

- [ ] **Step 1: Scoate comutatorul și variantele nealese.**
- [ ] **Step 2: Andrei citește cele patru scripturi pe pagină**; corecturile lui intră în fișierele `.md`, cu testele rulate după fiecare rundă (`node --test "servicii/vanzari/*.test.mjs"` → PASS).
- [ ] **Step 3: `CLAUDE.md`:** în „Unde sunt lucrurile”, rândul „Scripturile de apel (la rece, cald, analiza, închiderea) și pagina lor | `servicii/vanzari/`”; în „Lucrul pentru clienți”, o propoziție că apelurile urmează `servicii/vanzari/`.
- [ ] **Step 4: Stadiul** în `docs/progres-brainstorming.md` („DE AICI CONTINUĂM”) și în memorie.
- [ ] **Step 5: Commit** — `vânzări: varianta aleasă, corecturile; stadiul`
- [ ] **Step 6: Unirea în `main` doar la „da”-ul lui Andrei**, apoi `git push`. (Nu atinge `site/` sau `crm/`: nu trebuie `vitest`/`lint`; rulează totuși `node --test "servicii/**/*.test.mjs"` ca să nu strice testele celorlalte servicii.)
