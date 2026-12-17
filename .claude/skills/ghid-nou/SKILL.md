---
name: ghid-nou
description: Folosește când Andrei vrea un ghid nou pe buildwithac.ro pentru patronii de firme (cât costă, ce le trebuie, cum sunt găsiți pe Google, cum nu mai pierd clienți), când zice „fă ghidul”, „ghid nou”, „următorul ghid”, „scrie ghidul despre…”, sau când un ghid publicat (inclusiv unul din cele 6 tutoriale vechi) trebuie actualizat.
---

# Ghid nou

## Pe scurt
Ghidurile de pe site sunt pentru **patronii de firme**: răspund la ce caută pe Google înainte să cumpere și îi duc, cinstit, spre serviciul potrivit. Claude face tot: cercetarea, structura, textul, verificarea. Andrei aprobă structura, citește ghidul pe telefon și spune „Publică”.

Tutorialele AI nu mai ajung pe site (stau doar pe rețele). Pentru actualizarea celor 6 tutoriale vechi, vezi `tutoriale-vechi.md`.

Citește înainte: `CLAUDE.md` (regulile) și **`standard.md`** din dosarul ăsta (cititorul, frontmatter-ul, prețurile, componentele, tonul). Fără ele nu scrii nimic.

## Pașii
1. **Subiectul.** Din `continut/ghiduri/subiecte.md` (lista de subiecte, în ordine) sau de la Andrei. Alege slug-ul (cuvintele căutate, litere mici, cratime, fără diacritice, fără dată) și creează `continut/ghiduri/<slug>/note.md`.
2. **Întrebările din Google.** Caută fraza subiectului și 2–3 variante ale ei (WebSearch). Notează în `note.md`:
   - întrebările pe care le pun oamenii (casetele „Oamenii întreabă și”, sugestiile, forumurile);
   - ce răspund primele 3–5 rezultate și **ce lasă nelămurit**; de acolo vine valoarea ghidului nostru. Ideile da, textul lor nu (regula din `CLAUDE.md`).
3. **Cifrele.** Prețurile noastre le iei din `site/components/nou/servicii/` (în ghid apar doar prin `<Pret>`). Orice cifră din afară o verifici azi, pe site-ul oficial, și o notezi cu link-ul și data. Numele butoanelor, din paginile oficiale de ajutor.
4. **Structura, la Andrei.** Îi arăți în chat, scurt: titlul, `raspuns`, titlurile `##` (cu o frază fiecare), întrebările frecvente, serviciul spre care duce și categoria. Scrii textul doar după ce o aprobă. Ce schimbă el devine structura.
5. **Textul.** `site/content/ghiduri/<slug>/index.mdx`, după `standard.md`: 1.000–1.500 de cuvinte, `tip: firme`, `actualizat` și `publicat` = azi.
6. **Verifică.** Din `site/`: `npm run verifica -- <slug>` (zero erori; fiecare avertisment citit și rezolvat sau explicat) și `npm run lint`. Apoi lista de mai jos, de mână.
7. **Andrei citește** pe telefon: pornești serverul (`npm run dev`) și îi dai adresa exactă (`http://localhost:3000/nou/ghiduri/<slug>`; după lansare, fără `/nou`), sau previzualizarea Vercel după push (`publicare.md`). Corecturile, până spune „Publică”.
8. **Publică** după `publicare.md`.
9. **Marchează subiectul** ca publicat în `continut/ghiduri/subiecte.md` (data și slug-ul).

## Lista de verificare înainte să-i arăți lui Andrei
| Ce | Cine prinde |
|---|---|
| `raspuns` dă răspunsul, nu îl promite | de mână |
| prețul nostru doar prin `<Pret>`; cifrele din afară cu sursă | `verifica` avertizează la sume scrise de mână |
| fiecare sursă se deschide și spune ce scrie în ghid | de mână |
| `serviciu`, `inrudite`, `<Pret serviciu>` există | `verifica` |
| fără „firme mici” | `verifica` |
| un singur titlu (fără `#`), titlurile `##` text simplu | `verifica` |
| titlul pentru Google ≤ 60, descrierea ≤ 160 de caractere | `verifica` (avertisment) |
| 1.000–1.500 de cuvinte, fără umplutură | de mână |
| fără clienți, cifre sau recenzii inventate | de mână |
| spune și când patronul se descurcă fără noi | de mână |
| sedila, linia lungă „—”, text de umplutură | `verifica` |
| tonul și semnele de text AI (`standard.md`) | de mână: citește tot ghidul cu voce tare, o dată |

## Actualizarea unui ghid publicat
Ramura `ghid/<slug>`, modificările, `actualizat` = azi, cifrele din afară verificate din nou, apoi verificarea și publicarea ca mai sus. `verifica` avertizează când un ghid n-a mai fost actualizat de 90 de zile. Când se schimbă un preț al nostru, ghidurile nu se ating: `<Pret>` îl ia singur.

## Greșeli frecvente
- Prețul nostru scris de mână în text: rămâne vechi când se schimbă pe pagina serviciului.
- Un ghid care vinde din primul paragraf: cititorul pleacă. Întâi răspunsul, serviciul vine la final.
- Cifre din memorie: verifică-le pe site-ul oficial, azi.
- Text scris înainte ca Andrei să aprobe structura.
- Ghid pornit direct pe ramura publică: ciornele stau doar pe `ghid/<slug>`.
