# Vânzările: scripturile de apel

Cum ajungi de la primul telefon la „da”, pentru site-uri și automatizări. Designul: `docs/superpowers/specs/2026-12-01-scripturi-apeluri-design.md`.

## Drumul

```
SCURT (5–10 min, telefon)                         LUNG (20–45 min, Google Meet)      ÎNCHIDERE (10 min)
Rece: observația de pe Maps → întrebări
      → formularul Tally pe WhatsApp
      → apelul 2, după formular ─────────┐
Cald: „ce v-a atras la formular/postare” ┴► situația → problema → ce a încercat
                                            → viitorul → programarea ──► analiza + auditul ──► propunerea ──► „da”
                                                                         → oferta + prețul                   → client-nou + Tally
```

**Scripturile sunt în documentul Google [Scripturi de apel · buildwithac](https://docs.google.com/document/d/1c4DEiBqjKwuy-WJ34MDNO2cOSAdb1iBSR-kHzJ6OYQo/edit).** E textul principal: Andrei îl modifică direct acolo, de pe laptop sau de pe telefon. Claude îl citește și îl editează prin conectorii Google Drive și Google Docs. Prima variantă (2026-12-01) a fost scrisă în fișiere markdown, cu o pagină de citit; sunt în istoricul git (commit `b5cf08f`).

| Apelul | Secțiunea din document | Se termină cu |
|---|---|---|
| La rece, firme de pe Google Maps (5–7 min) | „Apelul la rece”, cu „Fișa de pregătire” înainte | formularul Tally al serviciului trimis pe WhatsApp (site `tally.so/r/Qo1xzg`, automatizări `tally.so/r/M1X8qg`, aceleași ca după „da”), de completat în 24–48 de ore; analiza se programează la apelul 2, după ce îl completează (decizia lui Andrei, 2026-12-02: mai multe informații și vezi că e serios) |
| Cald, din formular sau reclamă (5–10 min) | „Apelul cald” | analiza programată |
| Analiza + auditul (20–30 min site, ~45 min automatizări, Meet) | „Analiza și auditul” | prețul spus, propunerea promisă, închiderea programată |
| Închiderea (10 min) | „Apelul de închidere” | „da” (Tally, `client-nou`) sau „nu” (motivul în CRM) |
| Obiecțiile, la toate | „Obiecțiile” | |

Primul apel nu vinde nimic și nu spune prețul: la rece duce la formular, la cald programează analiza. Prețul se spune abia pe Meet. Analiza e gratuită și omul pleacă cu ceva util chiar dacă nu lucrați împreună.

**Regulile scripturilor** (când Claude scrie sau schimbă ceva în document): fără clienți, cifre sau recenzii inventate (la „Ce clienți ați mai avut?”: „Sunteți printre primii”); singular, fără „colegul meu” sau „closer”; fără manipulare și fără înregistrarea apelului; „dumneavoastră” în replici; prețurile de mai jos; ș, ț cu virgulă; tonul din `.claude/skills/ghid-nou/standard.md`.

**Din NEPQ** (scriptul de model, 2026-12-02) s-au luat: cadrul de la început, „cele două adevăruri”, clarificarea și impactul înainte de cifre, „ce v-a oprit?”, criteriile lui, viitorul cu cuvintele lui, tranziția cu permisiune și întrebarea de după prezentare, recomandările la predare. **Nu se iau:** întrebările despre familie și viața personală, presiunea („ești dispus să te mulțumești cu asta?”), țintele de venit personal. La programare, Andrei a păstrat varianta lui cu „prioritate”.

## Prețurile spuse pe apel

- Site: de la 200 € (landing page). Automatizări: de la 400 €. Plătite o dată.
- Mentenanța lunară, opțională, recomandată: **suma nu e hotărâtă** (în script: `[mentenanța: suma de hotărât]`).
- Ce plătește clientul separat: domeniul (~14,52 € pe an), n8n Cloud (20 € pe lună la plata anuală, 24 € la plata lunară), AI-ul pe folosire, prin API. Prețurile se reverifică la fiecare propunere, în `servicii/site-uri/README.md` și `servicii/automatizari/README.md`.

## După fiecare apel

Notița la lead, în CRM, în ordinea etapelor, cu scorul la început („Scor 4 · …”). Scorul, de la 1 la 5: interesul, cât de repede vrea, cum a primit prețul. Sursa: `cold_calling` la apelurile la rece.

## Ce e încă deschis

- Suma mentenanței.
- Pagina „Apel” în CRM, cu notițe pe etape: după 1–2 săptămâni de apeluri reale, într-un design separat.
- Schița de site oferită la apelul la rece e în „Apelul la rece”, etapa 04, marcată „de încercat”.

## Ce spune legea

Verificat la 2026-12-01, cu skill-ul `legal-advisor-ro` și o căutare pe web. Informativ, nu consultanță juridică: dacă ajungi să suni mult (sute de firme pe lună) sau să angajezi pe cineva care sună, întreabă un avocat de protecția datelor.

**Pe scurt: poți suna firmele de pe Google Maps, dacă te prezinți, spui de unde ai numărul, oprești la primul „nu mă mai sunați” și ții evidența celor care au zis-o.**

- **Legea 506/2004, art. 12** cere acordul dinainte pentru reclamele trimise prin apeluri **automate** (fără om la telefon), fax și e-mail. Apelul făcut de tine, om cu om, nu e numit acolo. Juriștii nu sunt de acord între ei: unii zic că intră și el sub acord, alții că nu. N-am găsit o poziție oficială a ANSPDCP. Deci riscul nu e zero, dar e mic cât suni numărul public al firmei, despre firma ei.
- **GDPR** nu se aplică firmei (SRL-ul), ci oamenilor: patronul cu numele lui, un PFA sau II, unde numărul e de obicei al persoanei. Pentru ei, temeiul e **interesul legitim** (considerentul 47 din GDPR: marketingul direct poate fi interes legitim). Ce îl face rezonabil: suni un număr pus public de firmă ca să fie sunată, despre afacerea ei, nu acasă, despre altceva.
- **Ce spui la început** (GDPR, art. 14: omul trebuie să afle cine îi folosește datele și de unde le are): numele tău, „buildwithac”, că suni ca să-i propui ceva, că ai luat numărul de pe Google Maps. Dacă întreabă mai mult: „Scrie tot pe buildwithac.ro, la Confidențialitate.”
- **„Nu mă mai sunați”** (GDPR, art. 21: dreptul de opoziție la marketing e absolut): închei politicos pe loc, nu insiști, nu mai suni, nu scrii pe alte canale. În CRM marchezi lead-ul „Nu mă mai sunați” și păstrezi doar numărul și data, **fără termen**: e dovada că ai respectat cererea. ANSPDCP a dat amenzi (1.000–2.000 €) exact pentru firme care au sunat din nou după opoziție.
- **Ce notezi în CRM despre o firmă sunată la rece:** doar ce îți trebuie pentru apel: numele firmei, numărul public, prenumele omului cu care ai vorbit, ce face firma, ce ați stabilit. Fără date despre viața lui personală. Dacă n-a ieșit nimic, intră la regula CRM-ului: după un an rămâne fără nume.
- **Înregistrarea apelului** (nu înregistrăm acum): ar cere să-i spui omului la începutul apelului că înregistrezi, de ce și cât păstrezi, plus un temei (de obicei acordul lui). Înainte să înregistrezi, întreabă un avocat.

**De făcut înainte de primul apel la rece:**
1. Pe `buildwithac.ro/confidentialitate`, un paragraf despre apelurile către firme: de unde iei numărul (Google Maps), de ce suni, cât păstrezi notițele, cum spui „nu mă mai sunați”. Azi pagina vorbește doar despre cererile din formular.
2. În CRM, un fel de a marca „Nu mă mai sunați” (o notiță cu textul ăsta ajunge până la pagina „Apel”).

Surse: [Legea 506/2004 (ANCOM)](https://sitevechi.ancom.ro/uploads/links_files/LEGE_nr_506_2004.pdf), [legislatie.just.ro](https://legislatie.just.ro/Public/DetaliiDocument/214211), [cele două interpretări ale apelurilor om cu om](https://ceelegalmatters.com/14860-voice-to-voice-marketing-is-there-any-need-for-consent), [amendă pentru apeluri după opoziție](https://startupcafe.ro/gdpr-romania-o-firma-a-primit-o-amenda-de-2-000-eur-pentru-sms-uri-si-apeluri-telefonice-a-doua-sanctiune-in-cateva-luni-106406), [Dormeo, marketing direct](https://www.profit.ro/perspective/dormeo-amenda-pentru-marketing-direct-22482347).
