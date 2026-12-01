# Scripturile de apel: design

Data: 2026-12-01. Stadiu: în discuție cu Andrei.

## De ce
Andrei începe să caute clienți singur: sună firme mici găsite pe Google Maps (fără site, cu site vechi, cu muncă repetată care s-ar putea automatiza) și sună lead-urile venite din formularul de pe site și din reclame. Are nevoie de scripturi pe care să le urmeze în timpul apelului, scrise pentru serviciile lui (site-uri, automatizări), nu pentru coaching sau mentorat.

Inspirația (doar ordinea și ideile, nu textul): două scripturi de „setter” primite de la Andrei, unul pentru un program de mentorat în fitness, unul de la APAR (Asociația pentru Antreprenoriat din România). Ce s-a luat și ce nu e la „Deciziile lui Andrei”.

## Scopuri
- Patru scripturi, unul pentru fiecare apel din drum (mai jos), plus obiecțiile și fișa de pregătire pentru apelul la rece.
- O pagină pe care Andrei o ține deschisă pe laptop în timpul apelului, cu scriptul pe etape.
- Scriptul se poate schimba ușor după primele apeluri: textul stă într-un singur loc.

## Ce nu facem
- Nu vindem la primul apel. Apelul scurt doar programează analiza.
- Nu schimbăm CRM-ul acum. Sursa `cold_calling` există deja. O pagină „Apel” în CRM vine după 1–2 săptămâni de apeluri reale, într-un design separat.
- Nu înregistrăm apelurile (Vocaroo din scriptul de fitness) până nu verificăm acordul cerut în România.
- Fără mesaje automate (SMS, WhatsApp) către firmele sunate la rece.

## Ce n-are voie să fie (anti-scopuri)
- **Manipulare.** Nimic de felul „Să înțeleg că nu te interesează să faci bani?”, urgență falsă („am doar 5 minute”), „cum te face asta să te simți?”.
- **Cifre, clienți sau recenzii inventate.** Andrei n-are încă clienți. La „Ce clienți ai mai avut?” răspunsul e cinstit: „Sunteți printre primii”, apoi portofoliul și conceptele (marcate „Concept”). Cifrele de pe apel sunt ale omului (calculatorul, cu numerele lui), nu promisiuni.
- **Echipă falsă.** Andrei e singur și vorbește la singular („fac”, nu „facem”); nu există „colegul meu” sau „closerul”.
- **Ton de vânzător antrenat.** Tonul e cel din `CLAUDE.md` (ghidurile): direct, fraze scurte, ce face, cât durează, cât costă.

## Constrângeri
- Română cu diacritice cu virgulă (ș, ț).
- „Dumneavoastră” la început; Andrei trece pe „tu” dacă o face omul.
- Analiza e gratuită și omul primește ceva concret din ea chiar dacă nu lucrează cu Andrei (promisiunea din formularul de pe site).
- Prețurile spuse pe apel trebuie să fie cele de mai jos; nimic din `servicii/` nu se contrazice.

## Drumul

```
SCURT (5–10 min, telefon)                     LUNG (20–45 min, Google Meet)       ÎNCHIDERE (10 min)
Rece: observația de pe Maps + permisiunea ─┐
Cald: „ce te-a atras la formular/postare” ─┴► situația → problema → ce a încercat
                                               → viitorul → intervalul de preț
                                               → programarea ──────► analiza + auditul ──► propunerea ──► „da”
                                                                     → oferta + prețul                   → client-nou + Tally
```

Și lead-ul din formular primește întâi apelul scurt, apoi analiza (decizia lui Andrei).

## Cele patru scripturi

### 1. Apelul la rece (5–7 min)
- **Fișa de pregătire (2–3 min, înainte):** numele firmei, stelele și ce zic recenziile pe Maps, are site (și cum arată pe telefon) sau nu, Instagram/Facebook, ce se vede că lipsește. Din ea iese **observația** cu care deschide.
- **Deschiderea:** cine e, de ce sună, observația concretă, cere permisiunea („vă rețin două minute?”).
- **Câteva întrebări** din lista de la apelul cald, scurtate: cu ce se ocupă, cine răspunde la telefon și la mesaje, cum își fac programările, unde pierd timp sau clienți.
- **Oferta analizei** și programarea (ca la apelul cald, pașii 7–8).
- **Situațiile speciale:** răspunde un angajat (cere patronul și când îl poate prinde); „de unde aveți numărul?” („de pe Google Maps, e numărul public al firmei”); „nu mă interesează” (o singură întrebare, apoi încheie frumos și nu-l mai sună); nu răspunde (cel mult două încercări).
- **Modelul de site oferit la finalul apelului** („vreți să vă fac o schiță?”) e nehotărât: scriptul îl are ca ramură opțională, marcată „de încercat”.

### 2. Apelul cald, din formular sau reclamă (5–10 min)
Ordinea e fixă; întrebările de bază sunt ale lui Andrei:
1. **Deschiderea:** cine e, de unde vine cererea; „Ce v-a atras la formular / la postare?”
2. **Situația:** are o afacere sau lucrează la una, în ce domeniu; ce vinde concret (dacă vinde); de când; câți oameni sunt; e singur sau are asociat.
3. **Ziua lui:** „Dumneavoastră cu ce vă ocupați concret în firmă?” Dacă spune „de toate”: „Dacă luăm o zi obișnuită, unde se duce cel mai mult timp?”
4. **Problema:** „Unde simțiți că se blochează cel mai tare firma acum?”, apoi concretizarea, pe ce rezolvă Andrei: clienții nu vă găsesc, cererile primesc răspuns târziu, oamenii nu vin la programare, timpul pierdut cu munca repetată, site-ul nu aduce nimic. Întrebările calculatorului (câte cereri, câte programări ratate, cât aduce un client) dau cifrele **lui**.
5. **Ce a încercat** până acum; ce a mers și ce nu. „Dacă peste 6 luni e la fel, ce vă costă?”
6. **Viitorul:** cum vede o colaborare care chiar l-ar ajuta.
7. **Rezumatul + intervalul de preț:** „Deci acum…, vreți…, v-a oprit… Am înțeles bine?” apoi „Un site pornește de la 200 €, automatizările de la 400 €. E în zona la care vă gândeați?” Cine decide (asociatul pe apel, dacă e cazul).
8. **Programarea:** două variante de zi și oră; durata spusă cinstit (site ~20–30 min, automatizări ~45 min); pe Google Meet, de pe laptop, cu ecranul partajat, într-un loc liniștit; confirmarea pe e-mail.
- **Dacă întreabă „de ce mă întrebați asta?”:** analogia cu doctorul (nu te poate ajuta dacă nu-i spui ce te doare), adaptată.

### 3. Apelul lung: analiza + auditul (20–45 min, Meet)
1. **Unde rămăseserăm:** „Data trecută mi-ați zis [problema]. S-a schimbat ceva?”
2. **Cum lucrează azi, pe ecran.** Site: ce vede un client pe Google și pe telefon. Automatizări: drumul unei cereri de la primul mesaj la programare (unde stă, cine o preia, în ce aplicații).
3. **Cifrele lui:** calculatorul de pe site, completat împreună.
4. **Ce ar face Andrei:** 1–3 lucruri, în ordinea în care aduc cel mai mult, cu cel mai apropiat concept sau demo din portofoliu.
5. **Ce primește oricum:** un sfat pe care îl poate aplica singur.
6. **Prețul:** intervalul pentru ce s-a discutat, plus costurile separate (mai jos) și mentenanța.
7. **Pasul următor:** site → 2–3 variante + propunerea; automatizări → propunerea în PDF în 1–2 zile (`servicii/automatizari/`). Programează pe loc apelul de închidere.

### 4. Apelul de închidere (10 min)
Întrebările lui despre propunere, obiecțiile, „da”. După „da”: skill-ul `client-nou` și formularul Tally al serviciului.

## Prețurile spuse pe apel
- **Site:** de la 200 € (landing page).
- **Automatizări:** de la 400 €, **o plată la început**, apoi **mentenanță lunară, opțională, recomandată** (structura din `servicii/automatizari/README.md`). Același model la site. **Suma mentenanței nu e hotărâtă:** în script e un loc gol, marcat.
- **Ce plătește clientul separat, spus pe apel:** domeniul (~14,52 € pe an, ROTLD, `servicii/site-uri/README.md`); contul n8n Cloud (20 € pe lună la plata anuală, 24 € la plata lunară); **AI-ul folosit de automatizare, plătit pe folosire prin API** (fără abonamente; suma depinde de câte mesaje trec prin automatizare). Prețurile se reverifică la fiecare propunere.

## Obiecțiile
Un fișier separat, folosit din toate apelurile: „n-am timp acum”, „trimiteți-mi pe mail”, „am un nepot care face site-uri”, „e scump”, „mă mai gândesc”, „clienții mei vor să vorbească cu un om”, „ce clienți ați mai avut?” (răspunsul cinstit de mai sus).

## După fiecare apel
Scorul (de la 1 la 5, după interes, urgență și deschiderea la preț) și notițele în CRM, la lead, în ordinea etapelor. Sursa: `cold_calling` sau cea a cererii. Scorul se scrie la începutul notiței (de exemplu „Scor 4 ·”); un câmp separat vine, dacă e nevoie, cu pagina „Apel” din CRM (alegerea mea).

## Abordări
- **A.** Doar fișiere text în `servicii/vanzari/`. Cel mai ușor de schimbat; nimic de privit în timpul apelului în afară de text.
- **B.** O pagină „Apel” în CRM, cu notițe pe etape salvate la lead. Cea mai comodă, dar e o lucrare întreagă în CRM pe un script care se va schimba mult. Amânată.
- **C. (aleasă de Andrei)** Fișierele text **plus** o pagină de citit în timpul apelului. Dezavantajul (textele în două locuri) se evită: **pagina citește direct fișierele text**, deci scriptul se scrie o singură dată.

## Deciziile lui Andrei
- Primul apel doar programează analiza; nu vinde (nici la rece, nici la cald).
- Analiza și auditul sunt **un singur apel lung, gratuit**.
- Intervalele: site de la 200 €, automatizări de la 400 €.
- AI-ul la automatizări: doar plata pe folosire, prin API.
- Din scripturile de inspirație se iau ordinea și ideile; întrebările de bază sunt lista lui (deschiderea, situația, ce vinde, ce face el concret, asociatul, blocajul, problema concretă, ce a încercat, colaborarea pe viitor).
- Abordarea C.

## Propunerile mele, acceptate de Andrei („e bine, mergi mai departe”)
Fișa de pregătire și observația de pe Maps; intervalul de preț spus la finalul apelului scurt; plata o dată + mentenanța; scoaterea întrebării despre venit, a manipulării și a înregistrării; „dumneavoastră” la început; structura apelului lung și apelul de închidere de 10 minute; lista de obiecții.

## Ce rămâne deschis
- Suma lunară a mentenanței (loc gol în script).
- Modelul de site oferit la apelul la rece (ramură opțională, „de încercat”).
- **De verificat cu `legal-advisor-ro`, înainte de primul apel la rece:** ce cere legea în România pentru apelurile către firme (B2B, inclusiv PFA, unde numărul e al unei persoane) și ce înseamnă obiecția „nu mă mai sunați”. Rezultatul intră în script și în fișa de pregătire.

## Ce rămâne la constructor
- Numele fișierelor din `servicii/vanzari/` (de exemplu `apel-rece.md`, `apel-cald.md`, `apel-analiza.md`, `apel-inchidere.md`, `obiectii.md`, `fisa-pregatire.md`, `README.md` cu drumul).
- Pagina: un fișier HTML static în `servicii/vanzari/`, servit local cu `python -m http.server` (extensia Chrome nu deschide `file://`). Arată scriptul ales pe etape, cu salt între etape și obiecțiile la un clic. Sistemul vizual din `CLAUDE.md`, folosită pe laptop. **Aspectul îl alege Andrei în browser, din 2–3 variante cu comutator.**
- Formatul markdown al etapelor, ca pagina să le poată împărți (de exemplu titluri `## 01 Deschiderea`).
- Textele exacte, în tonul din `.claude/skills/ghid-nou/standard.md`; Andrei le corectează pe pagină.
- Cât de lungă e fiecare variantă de răspuns (ramurile „dacă spune X”).

## Gata când
Andrei a ales aspectul paginii, a citit cele patru scripturi pe pagină și le-a aprobat; verificarea legală e făcută și trecută în script.

## Schimbare după construire (2026-12-01, decizia lui Andrei)
Andrei vrea să **modifice singur textul scripturilor**, ca într-un document, nu să le citească pe o pagină. Scripturile s-au mutat în documentul Google „Scripturi de apel · buildwithac” (linkul în `servicii/vanzari/README.md`), care e acum textul principal. Pagina `apel.html`, fișierele markdown și testele lor au ieșit din proiect (rămân în istoricul git, `b5cf08f`). Regulile scripturilor sunt scrise în README, pentru când Claude editează documentul. Notițele din timpul apelului rămân în CRM.
