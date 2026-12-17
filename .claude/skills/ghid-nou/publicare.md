# Publicarea unui ghid

Comenzile `npm` rulează din `site/`, iar `git` din rădăcina repo-ului. Pe ramura publică nu ajunge nimic neterminat.

## Ramura de bază
Ghidurile pentru firme ies odată cu site-ul nou. Află întâi unde se unesc:
- **cât există ramura `site-nou`** (`git ls-remote --heads origin site-nou` scrie un rând): baza e `site-nou`. Ghidul ajunge pe buildwithac.ro abia la lansarea site-ului nou. Adresa lui de probă e `/nou/ghiduri/<slug>`;
- **după lansare** (ramura `site-nou` nu mai există): baza e `main`, iar adresa e `/ghiduri/<slug>`.

Mai jos, `<baza>` e una din cele două.

## Pașii
1. **Ramura:** `git switch <baza> && git pull && git switch -c ghid/<slug>`
2. **Commit** după fiecare rundă de lucru (`ghid <slug>: …`, cu finalul obișnuit `Co-Authored-By`). `continut/ghiduri/<slug>/note.md` intră și el în commit.
3. **Verificarea ciornei:** `npm run verifica -- <slug>` (zero erori) și `npm run lint`. Avertismentele se citesc unul câte unul; cele rămase se spun lui Andrei.
4. **Push:** `git push -u origin ghid/<slug>`. Vercel face singur o previzualizare.
5. **Link-ul previzualizării:** în Vercel → proiectul → **Deployments**, rândul cu ramura `ghid/<slug>` (ultimul, „Ready”), plus adresa ghidului (`/nou/ghiduri/<slug>` sau `/ghiduri/<slug>`). Andrei îl deschide pe **telefon**, conectat în Vercel (previzualizările cer conectare). Dacă `vercel` (CLI) e conectat (`vercel whoami`), `vercel ls` dă link-ul direct.
6. **Corecturi** cu Andrei. Fiecare rundă: commit, push, aceeași previzualizare se actualizează.
7. **La „Publică”** (doar la cuvântul lui Andrei):
   1. `actualizat` (și `publicat`, la un ghid nou) = azi;
   2. verificarea completă: `npm run verifica -- <slug>` (zero erori), `npx vitest run`, `npm run lint`, `npx tsc --noEmit -p .`;
   3. `git switch <baza> && git pull && git merge --no-ff ghid/<slug> && git push`, apoi `git push origin --delete ghid/<slug>`;
   4. pe `main`: după ~1–2 minute deschizi `https://buildwithac.ro/ghiduri/<slug>` și `/ghiduri`, pe lățimea de telefon: ghidul apare, în categoria lui, cu prețul corect pe buton. Pe `site-nou`: același lucru în previzualizarea ramurii `site-nou`, la `/nou/ghiduri`.
8. **Subiectul** trece în „Publicate” în `continut/ghiduri/subiecte.md`.

## Dacă `verifica` dă erori
Repară-le în ghid, nu în verificare. Dacă o regulă pare greșită pentru un caz real, spune-i lui Andrei și schimbă regula în `site/lib/verificare.ts`, cu test.

Build-ul de producție (`prebuild`) verifică toate ghidurile adevărate: un ghid cu erori unit în `main` oprește publicarea întregului site.
