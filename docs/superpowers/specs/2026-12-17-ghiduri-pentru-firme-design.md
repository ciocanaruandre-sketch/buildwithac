# Ghidurile pentru firme (designul, 2026-12-17)

Stadiu: ciornă, în așteptarea aprobării lui Andrei (verificat de un constructor pe 2026-12-17). Ramura de lucru: `site-nou` (site-ul nou, rutele ascunse `/nou/...`).

## De ce

Până acum, ghidurile de pe site erau versiunea completă a tutorialelor AI de pe TikTok, pentru oameni care învață AI. Andrei schimbă abordarea (2026-12-17), după ce a văzut ghidurile SimplifyWeb (`simplifyweb.ro/blog/`, 27 de ghiduri, citite pe 2026-12-17):

- ghidurile de pe site devin **ghiduri pentru patronii de firme**: răspund la ce caută ei pe Google înainte să cumpere (cât costă, ce le trebuie, cum sunt găsiți, cum nu mai pierd clienți);
- au două roluri: să fie **găsite pe Google** (SEO) și să ducă cititorul **spre serviciul potrivit**, cu prețul la vedere, apoi spre formular;
- **tutorialele AI rămân doar pe rețele** (TikTok, Instagram), pentru încredere; nu mai ajung pe site. Site-ul are oricum link-uri spre rețele.

Succesul: un patron care caută „cât costă un site de prezentare” ajunge la ghidul nostru, primește un răspuns cinstit și ajunge pe pagina serviciului sau la formular.

## Hotărât de Andrei

- **Varianta B (2026-12-17):** doar ghiduri pentru firme. Cele 6 tutoriale existente rămân online, la aceleași adrese (link-urile din clipurile vechi merg mai departe), dar nu se mai fac altele pe site.
- **Varianta A de construire:** același sistem de ghiduri (MDX în `site/content/ghiduri/<slug>/index.mdx`, adresa `/ghiduri/<slug>`), refăcut.
- **Lansarea site-ului nou se face cu primele 3–4 ghiduri gata**, nu cu lista goală.
- **„Firme mici” nu apare nicăieri public** (nici pe site, nici în ghiduri, nici în titluri). Publicul e același, dar nu-l numim așa.
- **Subsolul nou** (cerut în aceeași zi) e o bucată separată, după ghiduri; vezi „Legat, dar separat”.

## Ce luăm de la SimplifyWeb și ce nu

Luăm ideea și structura, nu textul și nici designul (regula din `CLAUDE.md`).

Luăm:
- subiecte după întrebările reale din Google; adrese scurte cu cuvintele căutate, fără dată în adresă (anul doar în titlu, la prețuri);
- lista ghidurilor **pe categorii**, fiecare ghid cu titlu și o propoziție, fără poze;
- în fiecare ghid: **răspunsul scurt la început**, cuprinsul „În acest ghid”, tabele unde ajută, „Întrebări frecvente”, „Surse”, „Citește mai departe”;
- semnătura „De echipa buildwithac”, data publicării și data actualizării, timpul de citit;
- estimările scrise ca estimări, sursele externe cu link;
- legătura spre pagina serviciului (direct la preț) și spre calculator; formularul la final.

Nu luăm: textele lor, caroiajul, culorile, promisiunile pe care nu le putem dovedi („două articole pe zi” etc.), formularul „provocare”.

## Publicul și tonul

Patroni de cafenele, saloane, clinici, imobiliare și alte firme de servicii, de pe telefon (390 px întâi). Tonul din `CLAUDE.md` rămâne (tu, fraze scurte, termenii explicați, fără exagerări de reclamă, butoanele cu numele exact). Vocea e **de echipă** („facem”). Fără „firme mici”, fără cifre, clienți sau recenzii inventate.

## Scopuri, ce nu facem, ce ar fi un eșec

Scopuri:
- un sistem în care un ghid nou se scrie ca text (MDX), cu câmpurile validate, și iese automat în stilul B3, cu tot ce cere SEO-ul;
- lista `/ghiduri` și pagina unui ghid în designul B3;
- primele 4 ghiduri publicate odată cu site-ul nou.

Nu facem (acum): căutare în listă (la 4–15 ghiduri nu e nevoie; se poate adăuga mai târziu), PDF pentru ghidurile noi, dicționar, unelte gratuite noi (generator etc.), pagini pe nișă (hotărâre veche: fără pagini pe nișă).

Ar fi un eșec chiar dacă merge tehnic:
- un ghid care sună a reclamă sau a text făcut cu AI;
- prețuri din ghid diferite de cele de pe paginile de serviciu;
- link-urile vechi ale tutorialelor care dau 404;
- o pagină lentă sau greu de citit pe telefon.

## Construirea (varianta A)

### Tipurile de ghid

Câmp nou în frontmatter: `tip: "firme" | "tutorial"`.
- `firme`: ghidurile noi. Apar în listă, în harta site-ului, cu formatul nou.
- `tutorial`: cele 6 existente. **Nu apar în listă**; pagina lor rămâne la aceeași adresă și se vede în continuare (cu bara de sus și subsolul noi, la mutarea finală). Rămân în harta site-ului.

### Câmpurile unui ghid pentru firme

Pe lângă `titlu`, `slug`, `descriere`, `actualizat`, `publicat`, `exemplu`:
- `categorie`: una din lista fixă de mai jos;
- `serviciu`: slug-ul paginii de serviciu spre care duce (`site-de-prezentare`, `landing-page`, `mentenanta`, `automatizari`, `asistent-ai`, `crm`), validat față de `PAGINI_SERVICII`;
- `raspuns`: răspunsul scurt de la început (2–4 propoziții);
- `titluSeo` (opțional): titlul pentru Google, dacă diferă de titlul paginii (≤ 60 de caractere);
- `intrebari`: lista „Întrebări frecvente” (întrebare + răspuns);
- `surse` (opțional): lista surselor externe (nume + link);
- `inrudite` (opțional): slug-urile ghidurilor pentru „Citește mai departe”; altfel se aleg din aceeași categorie.

Câmpurile tutorialelor (`cuvant`, `nivel`, `unelte`, `imagine`, `pdf`, `ceGasesti`, `durata`, `clip`) devin obligatorii doar la `tip: "tutorial"`. Timpul de citit se calculează din text (nu se scrie de mână).

### Categoriile

Pornesc după serviciile noastre, în ordinea scării site → automatizări → CRM: **Site-uri**, **Prețuri**, **Automatizări**, **Asistent AI**, **CRM**. O categorie fără ghiduri nu apare în listă.

### Lista `/ghiduri`

- Titlu, o propoziție, apoi secțiunile pe categorii; fiecare ghid = titlu + `descriere` + (discret) timpul de citit; link spre ghid.
- La final, o punte spre servicii și spre formular.
- Bara de sus și subsolul din site-ul nou.
- Designul: **3 variante cu comutator** (`?v=`), Andrei alege în browser, pe telefon. Componenta începută azi, `site/components/nou/ghiduri/Biblioteca.tsx` (variante cu poze și căutare, gândite pentru tutoriale), se înlocuiește.

### Pagina unui ghid

Ordinea: firimiturile (Acasă › Ghiduri › titlu), categoria, titlul, „De echipa buildwithac · actualizat la … · N minute de citit”, **răspunsul scurt** (evidențiat), cuprinsul „În acest ghid” (din titlurile `##`), textul, butonul spre serviciu (cu prețul „de la”, luat din `PAGINI_SERVICII`, nu scris în ghid), „Întrebări frecvente”, „Surse”, „Citește mai departe”, formularul (cu serviciul ales dinainte).

Piese de folosit în MDX (în stilul B3): tabel (markdown simplu), `<Atentie>` (o capcană reală), `<Pret serviciu="…" />` (prețul curent al serviciului, din date), `<Calculator />` (calculatorul existent, unde are sens), `<Pasi>` pentru o listă de pași numerotați. Fără `<GresealaMea>` la ghidurile pentru firme.

Designul: **3 variante cu comutator**, după ce Andrei alege lista.

### SEO

- `<title>`: `titluSeo` sau `titlu`, plus „ · buildwithac”; `description` = `descriere`.
- Adresa canonică, Open Graph cu o imagine generată din titlu (fără poze de pe net).
- Date structurate JSON-LD: `Article` (autor = organizația buildwithac, datele), `BreadcrumbList`. `FAQPage` nu mai aduce rezultate speciale în Google, așa că nu e nevoie.
- Harta site-ului: lista + ghidurile (`lastModified` = `actualizat`).
- Fiecare ghid leagă: serviciul lui, 1–3 ghiduri înrudite, calculatorul dacă e cazul.

### Verificarea (`npm run verifica`)

Pe lângă ce verifică azi (sedila etc.): câmpurile noi, `serviciu` existent, `inrudite` existente, fără „firme mici”, fiecare `<Pret>` cu un serviciu cunoscut, cel puțin o întrebare frecventă, un singur `#`.

### Cele 6 tutoriale

Rămân MDX-ul și componentele lor (`components/ghid/`). Pagina lor se lasă cum e până la mutarea finală, când primește bara de sus și subsolul noi. PDF-urile lor existente rămân.

## Regulile de scris (bucata 2)

Skill-ul `ghid-nou` și `standard.md` se refac pentru ghidurile pentru firme (subiect → întrebările din Google → structura → textul → Andrei citește → verificarea → publicarea pe ramura `ghid/<slug>`). Prețurile vin doar din paginile de serviciu; cifrele externe cu sursă; estimările marcate. `CLAUDE.md` se actualizează: drumul „clip → ghid” dispare, tutorialele stau doar pe rețele. Se face după ce e gata designul.

## Primele 4 ghiduri (bucata 3)

Propuse de Claude, acceptate de Andrei („Sună bine”):
1. Cât costă un site de prezentare în 2026 (și ce plătești în fiecare an) → Site de prezentare
2. Ce trebuie să conțină site-ul unei firme → Site de prezentare
3. De ce nu apare firma ta pe Google (și pe Google Maps) → Site
4. Mesaj automat pe WhatsApp Business: cum îl pui gratuit și unde se oprește → Automatizări

Lista mai lungă (de mai târziu): landing page (ce este), mentenanța (cât costă), programări online, clienții care nu vin, recenziile Google, chatbot pe site sau pe WhatsApp, CRM vs Excel.

## Legat, dar separat: subsolul nou (bucata 4)

Cerut de Andrei pe 2026-12-17, după modelul SimplifyWeb: link-uri spre tot site-ul, e-mailul, telefonul, „București și toată România”, iconițe spre rețele, datele firmei (denumirea, CUI, Registrul Comerțului, sediul) și cele două chenare ANPC (SAL și SOL). Plus un rând despre TVA (Legea 365/2002, art. 5 lit. h; hotărât de Andrei 2026-12-17): firmă neplătitoare de TVA, formularea confirmată de contabil. SOL: platforma europeană s-a închis pe 20 iulie 2025; de verificat la ANPC dacă chenarul mai e cerut. Datele firmei și numărul le dă Andrei; nu se inventează. Se face în variante cu comutator, după ghiduri. **Schimbat pe 2026-12-18:** fără rândul despre TVA (doar în oferta scrisă, hotărârea lui Andrei) și fără SOL: Ordinul ANPC 270/2026 cere doar pictograma SAL, cu link spre reclamatiisal.anpc.ro.

## Abordările luate în calcul

- **A. Același sistem, refăcut** (ALES): păstrează validarea, verificarea, harta site-ului și adresele; un singur sistem de întreținut.
- **B. Secțiune nouă separată** (`/blog` sau `/resurse`): mai curat, dar două sisteme; și „ghid” e cuvântul căutat.
- **C. Ghidurile scrise în cod** (ca paginile de serviciu): control total al aspectului, dar greu de scris și de corectat la ~1.000 de cuvinte.

## Decizii luate de Claude (după verificarea documentului; Andrei le poate schimba)

1. **Unde stau paginile până la lansare:** ca restul site-ului nou, sub rute ascunse, fără indexare: `/nou/ghiduri` și `/nou/ghiduri/[slug]`. La mutarea finală (`/nou` → `/`, unirea `site-nou` în `main`) ajung la `/ghiduri` și `/ghiduri/<slug>`; abia atunci primesc adresa canonică, intră în harta site-ului, iar tutorialele primesc bara de sus și subsolul noi. **Mutarea finală nu face parte din planul ăsta.**
2. **Site-ul de acum nu se strică între timp:** lista veche (Colajul), homepage-ul vechi (`numar`), pagina veche `/ghiduri/[slug]` și harta site-ului văd doar ghidurile `tip: "tutorial"`. Ghidurile pentru firme apar doar pe `/nou/ghiduri`.
3. **Ramura:** ghidurile pentru firme se scriu pe `site-nou` (sau pe ramuri `ghid/<slug>` pornite din `site-nou` și unite înapoi în ea) și ajung în `main` odată cu lansarea. Regula „pe `main` nu ajung ghiduri neterminate” rămâne.
4. **Ce acoperă planul următor:** doar bucata 1 (sistemul, lista, pagina unui ghid, verificarea). Bucățile 2 (regulile), 3 (cele 4 ghiduri) și 4 (subsolul) vin după, fiecare cu pașii ei.
5. **Prețurile:** `<Pret serviciu="…" />` arată textul „de la” al serviciului din `PAGINI_SERVICII`. Celelalte cifre din ghid (domeniul, găzduirea, prețurile pieței) sunt text, cu sursă sau marcate ca estimare. Prețurile de care au nevoie primele 4 ghiduri sunt deja hotărâte (site 450 €, mentenanță 40 €/lună, automatizări 100 €/lună).
6. **Formularul:** fiecare serviciu alege deja în formular opțiunea lui (`cheie` din paginile de serviciu); ghidul folosește aceeași cheie. În e-mailul cererii se adaugă un rând „A venit din ghidul: …”, ca să se vadă care ghid aduce cereri. CRM-ul nu se schimbă.

## Lăsat constructorului

Numele exacte ale componentelor și fișierelor, felul în care se generează imaginea Open Graph, cum se calculează timpul de citit, structura testelor.
