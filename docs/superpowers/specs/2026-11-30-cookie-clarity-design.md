# Clarity + bannerul de cookie-uri — design (scurt)

Data: 2026-11-30. Prototipul ales: `prototip/cookie-banner.html` (varianta **A · Bandă**, textul **Scurt**).

## De ce
Andrei vrea să vadă ce fac vizitatorii pe buildwithac.ro (hărți de click, derulare, înregistrări): vin mai ales de pe telefon, din Facebook, și 75% pleacă după o pagină. Microsoft Clarity (proiectul `zlur3pmapw`) pune cookie-uri, deci are nevoie de acord (Legea 506/2004, art. 4 alin. 5; Microsoft cere semnalul de acord pentru vizitatorii din SEE). Pagina de confidențialitate spune acum „fără cookie-uri de urmărire” și trebuie schimbată.

## Ce e (deciziile lui Andrei)
- **O singură categorie acum: statistici** (= Clarity). „Marketing” (Meta Pixel) **nu** apare până nu există Pixelul pe site; codul e pregătit pentru a doua categorie (varianta A din discuție).
- **Aspectul: A · Bandă**: jos, întunecat, linia gradientului logo-ului deasupra; pe telefon pe toată lățimea (12px margine), pe calculator centrat, ~760px, text în stânga, butoane în dreapta. Pe telefon acoperă butoanele copertei până alegi (acceptat).
- **Textul (cuvintele lui Andrei):** titlu „Cookie-uri”; „Folosesc cookie-uri Microsoft Clarity pentru a vedea cum este folosit site-ul și pentru a-l îmbunătăți. *Detalii*” (Andrei a ales varianta B pe 2026-11-30, după ce am aflat din termenii Clarity că Microsoft e operator independent) (link spre `/confidentialitate#cookie-uri`).
- **Butoanele „Refuz” și „Accept”, identice ca aspect** (contur crem), „Refuz” primul.

## Abordări luate în calcul
1. **Componenta proprie în site** — aleasă: fără biblioteci, arată ca site-ul, încarcă Clarity doar după „Accept”.
2. Bibliotecă (vanilla-cookieconsent): fereastra de setări gata făcută, dar aspect generic și ~20 KB.
3. Serviciu (Cookiebot, CookieYes): scanare automată, dar greu, șablon, încă un procesator de date, cost.

## Cum se comportă (propunerile mele, de corectat)
- **Fără acord, Clarity nu se încarcă deloc** (nici scriptul). După „Accept”: se injectează scriptul Clarity și se trimite semnalul de acord (Consent API v2: statistici „granted”, reclame „denied”). Forma exactă a apelului se verifică în documentația Clarity la implementare.
- **Alegerea se ține în browser** (localStorage, cu versiune și dată), nu în cookie. Bannerul **reapare după 6 luni** sau dacă se schimbă lista de categorii (de ex. când vine Pixelul).
- **Retragerea acordului:** link **„Setări cookie-uri”** în subsolul tuturor paginilor; redeschide bannerul. La „Refuz” după un „Accept”: se trimite semnalul „denied”, se șterg cookie-urile Clarity (`_clck`, `_clsk`) și se reîncarcă pagina.
- **Clarity doar pe `buildwithac.ro`, `www.buildwithac.ro` și `localhost`**: nu pe previzualizările Vercel, ca vizitele lui Andrei de acolo să nu intre în statistici (adăugat la plan, 2026-11-30). Testele interceptează `clarity.ms`, deci nu trimit nimic real.
- **Unde apare:** pe toate paginile aplicației (homepage, `/ghiduri`, ghiduri, confidențialitate, 404). **Nu** pe conceptele statice din `public/concepte/` (n-au Clarity).
- **Pe pagina de confidențialitate**, bannerul nu acoperă textul (rămâne, dar pagina are spațiu dedesubt).
- **Vercel Analytics rămâne** neschimbat (fără cookie-uri, fără acord).
- Bannerul nu se animă dacă vizitatorul a cerut „mișcare redusă”; se poate folosi cu tastatura; nu fură focusul.
- Testele: unitare pentru logica acordului (citire/scriere, expirare, versiune); în browser: bannerul apare, „Refuz” nu încarcă `clarity.ms`, „Accept” îl încarcă, „Setări cookie-uri” îl redeschide, pe telefon nu lățește pagina.

## Pagina de confidențialitate
- Secțiune nouă **„Cookie-uri”** (ancora `#cookie-uri`): ce e Clarity, ce înregistrează (click-uri, derulare, mișcări, înregistrări de sesiune, cu textul din câmpuri ascuns), cookie-urile și durata lor, temeiul (consimțământ, art. 6(1)(a)), cum îl retragi.
- **Microsoft** la „Cine mai vede datele” (SUA, transfer pe cadrul UE-SUA / clauze standard).
- Se scoate „Site-ul nu folosește cookie-uri de reclamă sau de urmărire” și se schimbă „Actualizat la”.
- Textul trece prin skill-ul `legal-advisor-ro` (ca pe 2026-11-01), cu tonul din `standard.md`.

## Ce face Andrei în Clarity (nu ține de cod)
- Setări → **Masking: Strict** (ascunde tot textul de pe pagină din înregistrări; cel puțin „Balanced”, care ascunde câmpurile). Recomand Strict: formularul are nume și telefon.
- Setări → cookie-uri / acord: lăsat pe „consimțământ cerut” dacă există opțiunea.
- Opțional: IP-urile proprii excluse, ca să nu-și vadă propriile vizite.

## Ce NU face
- Fără Meta Pixel acum; fără categorii goale.
- Fără Google Analytics (decizia lui Andrei).
- Fără serviciu extern de consimțământ.

## Lăsat constructorului
Numele fișierelor și al cheii din localStorage, cum se leagă componenta în `app/layout.tsx`, durata exactă a animației, textul exact al secțiunii de confidențialitate (după skill-ul juridic, cu Andrei).
