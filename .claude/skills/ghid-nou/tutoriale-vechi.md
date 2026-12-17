# Cele 6 tutoriale vechi (doar întreținere)

Până pe 2026-12-17, ghidurile de pe site erau tutoriale AI făcute din clipuri. De atunci, **tutorialele stau doar pe TikTok și Instagram**: pe site nu se mai fac altele. Cele 6 existente rămân online, la aceleași adrese (link-urile din clipurile vechi merg mai departe), dar nu apar în listă. Frontmatter-ul lor nu are `tip` (asta înseamnă `tutorial`).

Fișierul ăsta e doar pentru **actualizarea** lor (un preț schimbat, un buton redenumit, un link mort).

## Actualizarea
1. Ramura `ghid/<slug>`, pornită din ramura pe care stă site-ul public (`publicare.md`, pasul 1).
2. Modificarea, scrisă doar din componentele lor: `<DeCeAiNevoie>`, `<Pas titlu="…">`, `<Prompt>`, `<CeVezi src alt />`, `<DacaNuMerge>`, `<GresealaMea>` (doar din clip sau de la Andrei), `<Atentie>`. Tonul și semnele de text AI din `standard.md` rămân aceleași.
3. `actualizat` = azi.
4. Dacă are PDF (`pdf: true`): `npm run pdf -- <slug>`. Cheia și link-ul rămân aceleași; copia ajunge în `PDF ghiduri/<slug>.pdf`.
5. Din `site/`: `npm run verifica -- <slug>`, `npx vitest run`, `npm run lint`.
6. Unirea și push-ul ca în `publicare.md`, pasul 7. Verifici pagina pe telefon.

Câmpurile lor (`cuvant`, `ceGasesti`, `durata`, `nivel`, `unelte`, `imagine`, `clip`, `pdf`) nu se schimbă, în afară de ce trebuie actualizat.
