# WordPress: site-uri pe care clientul le are deja

Cum lucrezi la un site făcut deja în WordPress (cu Elementor, WooCommerce sau alt constructor): îl faci mai rapid, mai clar și mai ușor de folosit pe telefon, **în WordPress-ul lui**. Pașii concreți, de la acces până la live, sunt în `pasi.md`. Modelul a fost apelul cu Doncaster Driving School (decembrie 2026).

## Îmbunătățire sau site nou

| Îmbunătățești în WordPress-ul lui | Propui un site nou (`servicii/site-uri/`) |
|---|---|
| are rezervări, plăți, magazin, conturi de clienți | e un site de prezentare, fără nimic din coloana din stânga |
| are poziții bune în Google și multe pagini (pe zone, pe servicii) | are câteva pagini și aproape nicio vizită din Google |
| clientul ține la el și vrea doar „mai bine” | vrea oricum alt aspect, de la zero |
| tema și pluginurile încă primesc actualizări | tema e abandonată sau site-ul e spart |

La îndoială, îmbunătățirea: aceeași adresă și aceleași pagini, deci nu pierde nimic în Google, iar rezervările și plățile merg mai departe.

## Drumul clientului

| Pas | Ce se întâmplă | Cine / ce skill |
|---|---|---|
| 1 | Analiza din afară: PageSpeed pe mobil și desktop, codul paginii, hostingul (`pasi.md`, „Înainte de apel”). | Claude, cu Andrei |
| 2 | Apelul, cu scriptul făcut doar pentru lead (document Google lângă „Scripturi de apel”). Prețul nu se spune pe apel. | Andrei |
| 3 | Oferta scrisă în 48 de ore: variantele A / B / C și întreținerea lunară. | Claude scrie, Andrei trimite |
| 4 | La „da”: contractul (cu clauza de date), avansul de 50%, apoi fișa. | `client-nou` |
| 5 | Accesul, copia de siguranță, măsurătorile „înainte”, copia de test. | `pasi.md`, etapele 1–2 |
| 6 | Lucrul pe copia de test, pe etape; clientul aprobă pe copie. | `pasi.md`, etapele 3–6 |
| 7 | Mutarea pe live, seara, testele, măsurătorile „după” și raportul. | `pasi.md`, etapele 7–8 |
| 8 | Întreținerea lunară sau încheierea (`pasi.md`, „După”). | Andrei |

Încă nu există un skill pentru serviciul ăsta: lucrezi după `pasi.md`. Skill-ul se face după primul client terminat, din ce a mers și ce nu.

## Accesul: ce ceri și ce nu

- **Cont de Administrator în WordPress, pe numele tău.** Clientul îl face din **Users → Add New User → Role: Administrator**; tu primești e-mailul și îți pui singur parola. Editor (sau „membru”) nu ajunge: Editorul schimbă doar textul paginilor, iar pluginurile, cache-ul și setările cer Administrator.
- **FTP și baza de date**, din panoul hostingului. Clientul le creează fără să-ți dea contul de hosting.
- **Pachetul de hosting:** de el depinde dacă ai SSH (la OVH, doar de la pachetul Pro în sus). Fără SSH lucrezi prin WordPress, FTP și browser.
- **Nu ceri niciodată parolele clientului** (WordPress, hosting, Stripe, PayPal). Nici tu nu-i dai parolele tale.
- **Licențele pluginurilor plătite** (Elementor Pro și altele) stau pe contul clientului, nu pe al tău și nici pe al celui care i-a făcut site-ul. Dacă nu sunt ale lui, îi spui cum le trece pe numele lui. Fără copii „GPL” sau piratate.
- **Hostingul și domeniul** rămân pe contul lui și le plătește el. Tu doar le administrezi.

## Cum lucrezi în Claude Code

- **Parolele nu trec prin chat** și nu apar în capturi. Te conectezi tu în Chrome, la `/wp-admin`.
- **Parola de aplicație pentru terminal:** o generezi în profilul tău din WordPress (**Users → Profile → Application Passwords**; cere HTTPS, iar unele pluginuri de securitate o opresc). O scrii tu în `clienti/<slug>/wordpress/.chei.env`:
  ```
  WP_URL=https://www.<domeniu>
  WP_USER=<utilizatorul tău de administrator>
  WP_APP_PASSWORD=<parola de aplicație>
  ```
  Cu ea, Claude listează, oprește și pornește pluginuri și citește paginile prin API-ul WordPress (`/wp-json/wp/v2/...`): rapid și cu consum mic.
- **Prin Chrome, cu extensia:** setările din wp-admin (cache, pluginuri, reparații mici). Tu te uiți și aprobi. Consumă mult, din cauza capturilor: o etapă pe sesiune.
- **Elementor:** paginile lui stau în baza de date într-un format propriu. **Nu-l modifici direct în baza de date** și nici prin API. Schimbările de design le faci în editorul Elementor: la părțile mari dai tu click-urile după pași, iar Claude scrie CSS-ul și textele.
- **Din terminal:** măsurătorile (PageSpeed, Lighthouse, timpul de răspuns al serverului), verificarea codului paginilor, pozele convertite local, dacă e nevoie.

## Regulile de siguranță

1. **Copie completă înainte de orice schimbare** (fișiere + bază de date), descărcată la tine, nu doar pe server. Copiile hostingului sunt un bonus, nu o garanție.
2. **Nimic riscant direct pe live.** Actualizările mari, pluginurile noi și designul trec întâi prin copia de test.
3. **Pe copia de test nu pleacă nimic spre oameni reali:** oprești e-mailurile trimise de site, pui plățile în modul de test și oprești sincronizările cu alte aplicații (rezervări, CRM). Copia are în baza de date clienții reali ai firmei.
4. **Pe live, seara**, când se rezervă puțin, și cu o oră în care rezervările online sunt oprite dacă atingi magazinul sau baza de date.
5. **După fiecare schimbare pe live:** formularul, o rezervare și o plată de probă (rambursată), pe iPhone și pe Android.
6. **Fără cifre, recenzii sau rezultate inventate** pe site, ca peste tot. Doar ce confirmă clientul.

## Datele personale

Ca administrator vezi datele clienților firmei (comenzi, conturi, mesaje din formulare). Devii „persoana împuternicită” a clientului (GDPR, art. 28; în UK, UK GDPR): în contract intră clauza din `servicii/automatizari/gdpr.md`, adaptată (în engleză, la clienții din străinătate). Copiile de siguranță au aceleași date: stau doar pe laptop, în `clienti/<slug>/wordpress/copii/`, **nu** în Drive, și le ștergi la finalul colaborării.

## Prețurile și durata

Prețurile pentru UK, din oferta Doncaster (decembrie 2026). Pentru România se stabilesc la primul client de aici.

| Varianta | Ce intră | Ore de lucru | Preț (UK) |
|---|---|---|---|
| A | viteza: pluginuri, cache, poze, scripturi, reparațiile mici, actualizările | 12–17 | £450–500 (la £350 iese sub £30 pe oră) |
| B | A + prima pagină, butoanele, rezervarea mai ușoară pe telefon | 22–32 | £950 |
| C | tot site-ul | de estimat pe site | £1.300 |
| Mutarea hostingului | doar dacă serverul rămâne lent după A sau hostingul e pe contul altcuiva | 4–6 + o seară | £150–200, separat |
| Întreținerea | actualizările lunare, copiile, verificarea vitezei, raportul scurt | 1–2 pe lună | £50 pe lună (£80 cu 2 ore de modificări) |

Plata: 50% la început, 50% la final, prin transfer. Factura ca PFA către o firmă din străinătate: fără TVA, cu mențiunea „Neimpozabil în România conform art. 278 alin. (2) Cod fiscal”; de confirmat cu un contabil la primul client.

## Ce intră în git

Din `clienti/<slug>/wordpress/` intră doar `masuratori.md` (cifrele înainte / după) și `plan.md` (etapele și ce s-a ales). **Nu intră:** `.chei.env`, `copii/` și orice altceva (regula din `.gitignore`, verificată de `reguli-git.test.mjs`).

---

Verificat la 2026-12-03:
- WordPress: [Application Passwords](https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/), [API-ul pentru pluginuri](https://developer.wordpress.org/rest-api/reference/plugins/), [rolurile](https://wordpress.org/documentation/article/roles-and-capabilities/)
- OVHcloud: [SSH pe hosting](https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/ssh-on-webhosting), [copiile de siguranță](https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/ftp-save-and-backup), [prețuri UK](https://www.ovhcloud.com/en-gb/web-hosting/)
- Elementor: [licența expirată](https://elementor.com/help/when-does-my-license-expire-what-happens-after-that), [dezactivarea licenței](https://elementor.com/help/deactivating-an-elementor-pro-license), [prețuri](https://elementor.com/pricing/)
