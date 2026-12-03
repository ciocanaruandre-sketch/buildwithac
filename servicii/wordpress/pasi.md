# WordPress: pașii, de la analiză la live

Regulile și motivele sunt în `README.md`. Aici e ordinea. După fiecare etapă, o notă în `clienti/<slug>/jurnal.md`.

## Înainte de apel (din afară, fără acces)

1. **PageSpeed**, pe mobil și pe desktop, pe prima pagină și pe pagina de rezervare. Le rulează Andrei sau Claude, prin API-ul PageSpeed (`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<adresa>&strategy=mobile`). Notezi LCP (când apare partea principală), TBT (cât stă blocată pagina) și mărimea totală.
2. **Timpul de răspuns al serverului**, de 3 ori:
   `curl -s -o /dev/null -w "%{time_starttransfer}\n" https://<adresa>/`
   Google recomandă sub 0,8 secunde. Dacă variază mult (0,2 o dată, 2 altă dată), cache-ul nu se folosește mereu.
3. **Ce e instalat**, din codul paginii: pluginurile (`wp-content/plugins/<nume>`), constructorul și versiunea lui (`<meta name="generator">`, `ver=`), pluginul de cache (comentariul de la final). O versiune mult în urmă înseamnă că nu se mai fac actualizări: licența a expirat sau nu le face nimeni.
4. **Hostingul și domeniul:** serverele de nume (`nslookup -type=NS`), serverul (`nslookup <IP>`), e-mailul (`nslookup -type=MX`), registrarul și data expirării (pentru `.uk`: `rdap.nominet.uk`).
5. **Ce se vede cu ochiul:** pe telefon, la ~390px. Butoane prea multe, elemente plutitoare peste primul ecran, alunecare în lateral, hărți sau formulare stricate, cifre diferite între site și Facebook.

Ce nu se confirmă în cod se spune ca atare în script (la Doncaster: reCAPTCHA nu era încărcat „de 3 ori”).

## Etapa 1: accesul și copia (1–2 ore)

1. Clientul îți face contul de Administrator (`README.md`, „Accesul”). Te conectezi în Chrome.
2. Îți generezi parola de aplicație și o scrii în `clienti/<slug>/wordpress/.chei.env`. Claude verifică legătura citind lista de pluginuri.
3. Notezi în `plan.md`: versiunea WordPress și PHP (**Tools → Site Health → Info**), tema, pluginurile cu versiunile lor, licențele (**Elementor → License** și echivalentele).
4. **Copia completă**, cu un plugin de copiere sau din hosting: fișierele + baza de date, descărcate în `clienti/<slug>/wordpress/copii/<data>/`. Verifici că arhiva se deschide și are baza de date.
5. **Măsurătorile „înainte”** în `masuratori.md`: PageSpeed mobil și desktop (prima pagină + rezervarea), timpul serverului (3 încercări), mărimea paginii. Data și ora la fiecare.

## Etapa 2: copia de test (1–2 ore)

1. Un subdomeniu (de exemplu `test.<domeniu>`), pe același hosting, făcut de client sau de tine din panou.
2. Copiezi site-ul acolo, cu un plugin de copiere (de exemplu WP Staging sau Duplicator; ce permite varianta gratuită se verifică la primul client).
3. **Imediat după copiere, pe copie:**
   - **Settings → Reading → Discourage search engines** bifat, plus parolă pe tot subdomeniul (din hosting sau cu un plugin);
   - e-mailurile trimise de site oprite (cu un plugin de oprire a e-mailurilor);
   - plățile în modul de test (Stripe și PayPal au mod de test în setările WooCommerce);
   - sincronizările cu alte aplicații oprite (rezervări, CRM, newsletter).
4. Verifici că o comandă de probă pe copie nu trimite niciun e-mail și nu încasează nimic.

## Etapa 3: actualizările (1–2 ore)

Pe copie întâi: WordPress, tema, pluginurile, constructorul. Unul câte unul la cele mari (WooCommerce, Elementor), cu verificarea paginilor după fiecare. Dacă ceva se strică, notezi și nu-l duci pe live. Apoi aceleași actualizări pe live, seara, după o copie nouă.

## Etapa 4: viteza (5–8 ore)

Pe rând, cu măsurătoarea după fiecare pas mare (ce nu ajută se dă înapoi):

1. **Pluginurile nefolosite:** dezactivate pe copie, verificat site-ul, apoi șterse. Întrebi clientul înainte de oricare pe care nu-l recunoști.
2. **Scripturile încărcate degeaba:** reCAPTCHA doar pe paginile cu formular (sau un înlocuitor mai ușor, ca Cloudflare Turnstile), chatul încărcat mai târziu, feedurile sociale mutate mai jos sau scoase de pe prima pagină.
3. **Cache-ul:** pagina gata făcută servită de fiecare dată (verifici cu `curl` de 3 ori: timpii trebuie să fie apropiați și mici). Paginile de coș, plată și cont rămân fără cache.
4. **Pozele:** convertite în WebP și micșorate la mărimea la care se afișează; încărcarea întârziată pentru cele de sub primul ecran, dar **nu** pentru poza de sus.
5. **CSS și JS:** micșorate și, unde se poate, încărcate după afișare. Testezi meniul, formularele și rezervarea după fiecare schimbare: aici se strică cel mai des.
6. **Fonturile:** cât mai puține variante, cu `font-display: swap`.

## Etapa 5: reparațiile mici (1–2 ore)

Harta, alunecarea în lateral pe telefon (un element mai lat decât ecranul), zoom-ul blocat, link-urile stricate, elementele plutitoare care acoperă primul ecran.

## Etapa 6: designul (10–14 ore, plus 1–2 runde de păreri)

1. Variantele întâi în browser, ca pagini statice locale, cu comutator (`prototip/`, servite cu `python -m http.server 8765`). Andrei alege, apoi le vede clientul.
2. Se construiesc în Elementor pe copie: secțiunile ca șabloane (**Templates → Saved Templates**), ca să se poată exporta pe live.
3. Clientul aprobă pe copie, pe telefonul lui.

## Etapa 7: pe live (o seară)

1. Copie nouă a live-ului.
2. Rezervările online oprite pe durata lucrului, dacă atingi magazinul sau baza de date.
3. Aceleași setări ca pe copie; secțiunile Elementor exportate de pe copie (**Templates → Export**) și importate pe live.
4. Cache-ul golit, apoi testele: formularul, o rezervare și o plată reale, rambursate după, pe iPhone și pe Android. Rezervările pornite din nou.

## Etapa 8: măsurătorile „după” și raportul (1 oră)

Aceleași măsurători ca la etapa 1, în `masuratori.md`. Clientului îi trimiți un raport scurt: înainte / după, ce s-a schimbat, ce mai e de făcut. Fără exagerări: doar cifrele măsurate.

## Mutarea hostingului (doar dacă e nevoie, 4–6 ore)

1. Hostingul nou, pe contul clientului, plătit de el.
2. Site-ul copiat acolo și testat pe o adresă temporară.
3. **E-mailul:** dacă schimbi doar adresa serverului (înregistrarea A), e-mailul nu se atinge. Dacă muți și serverele de nume (de exemplu în Cloudflare), copiezi întâi înregistrările MX, SPF, DKIM și DMARC, altfel firma nu mai primește e-mailuri.
4. Seara: rezervările oprite, o copie finală a bazei de date mutată, apoi schimbi adresa serverului. Vechiul hosting rămâne plătit până verifici că tot merge (24–48 de ore).
5. Domeniul rămâne unde e, dacă nu e un motiv anume să-l muți.

## După

- **Cu întreținere:** lunar, o copie de siguranță descărcată, actualizările (cele mari întâi pe copia de test), PageSpeed și timpul serverului, formularul și rezervarea testate, raportul scurt. În `jurnal.md`: ce s-a actualizat și ce s-a reparat.
- **Fără întreținere:** ștergi parola de aplicație, contul FTP și copia de test; clientul îți șterge contul de Administrator (sau îl ștergi tu, la cererea lui). Ștergi `copii/` de pe laptop. Notezi în `jurnal.md` data și ce ai șters.
