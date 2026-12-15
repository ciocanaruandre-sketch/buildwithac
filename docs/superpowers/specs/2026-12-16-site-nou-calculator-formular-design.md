# Calculatorul și formularul pe `/nou` (designul B3)

Aprobat de Andrei: 2026-12-16. Ramura `site-nou`.

## De ce
Andrei a hotărât să păstrăm calculatorul („Cât poți câștiga dacă nu mai faci totul manual?”) și formularul „analiză gratuită” de pe homepage-ul live, refăcute în designul nou. Pe `/nou`, butoanele „Cere analiza gratuită” duc acum la un card fără formular.

## Ce facem
- **Calculatorul** stă imediat după secțiunea „Automatizări” (măsoară exact ce fac ele: cereri pierdute, absențe, timp).
- **Formularul** intră în cardul de final (`#final`, „Nu știi de unde să începi? Întreabă-ne.”), lângă butonul de WhatsApp.
- **2–3 variante de aspect** pentru fiecare, direct pe `/nou`, cu un comutator în colț (ca la bucățile de până acum). Andrei alege; variantele respinse se șterg.

## Ce nu se schimbă
- Calculul (`lib/calculator.ts`), verificarea (`lib/contact.ts`, `verificaCerere`), `/api/contact` și evenimentele `contact:serviciu` / `contact:calcul`. Reclamele, CRM-ul și e-mailurile merg ca acum.
- Pastilele formularului: Site · Automatizări · CRM · Altceva (se potrivesc cu cele 3 grupe de servicii).
- Homepage-ul live (`/`) rămâne neatins.

## Textele
Vocea de echipă („facem”, „te sunăm”, „scrie-ne”), nu singularul din formularul vechi. Fără cifre inventate; calculatorul rămâne „estimare prudentă, nu o promisiune”.

## Abordările luate în calcul
1. **Componente noi în `components/nou/`, care refolosesc logica** (ales): aspectul e liber, logica rămâne una singură.
2. Componentele vechi (`components/home/`) restilizate din CSS: legate de stilul vechi (Aurora, fonturi), greu de dus în B3.
3. Logică copiată în componente noi: două surse de adevăr; respins.

## Lăsat constructorului
Aspectul variantelor, animațiile (simple, fără să încetinească pagina), aranjarea pe ecran lat. Totul se proiectează întâi la 390px.
