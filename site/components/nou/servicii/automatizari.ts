// Pagina „Automatizări”. Faptele vin din docs/2026-12-14-simplifyweb-oferta-si-demo.md („Hotărât”, pe ramura receptioner-vocal),
// din servicii/automatizari/README.md și din răspunsurile lui Andrei pe 2026-12-16 (în cei 100 €/lună intră construirea și
// mentenanța; dacă pleacă, automatizările rămân în contul lui). 2026-12-17: fără demo; în locul lui, clipuri editate cu
// automatizările testate de noi (le face Andrei). Textele se reiau la final.
// 2026-12-16 (Andrei): 100 €/lună include o automatizare; fiecare în plus din modelele noastre +50 €/lună; cele de la zero, prețul
// după o analiză. Prima lună se plătește ca avans; la OK semnăm contractul pe 3 luni (prima lună deja plătită), numărate din
// prima zi în producție. Gata în 1–2 săptămâni de la apelul cu contul n8n. Avansul nu se restituie (Andrei): ca să fie valabil,
// clientul acceptă propunerea scrisă, cu clauza asta, ÎNAINTE să plătească (Codul civil: altfel avansul se returnează).
// 2026-12-21 (Andrei): pe pagină nu mai scriem despre avans și prima lună plătită; stau doar în ofertă.
// Clipurile editate cu automatizările testate (le face Andrei) vin la „Cum arată”, în locul capturilor.
import type { PaginaServiciu } from "./tipuri";

export const AUTOMATIZARI_PAGINA: PaginaServiciu = {
  slug: "automatizari",
  seo: { titlu: "Automatizări pentru firme", descriere: "Răspunsuri, programări și reamintiri, în mod automat. Le construim în contul tău și le ținem în funcțiune." },
  cheie: "automatizari",
  grupa: "Automatizări și AI",
  nume: "Automatizări",
  fraza: "Mesajele repetitive și programările se rezolvă în mod automat, iar tu te ocupi de clienți. Noi construim automatizările și le ținem în funcțiune.",
  pret: "de la 100 € / lună",
  cifre: [
    { val: "100 €", et: "pe lună, o automatizare inclusă" },
    { val: "3 luni", et: "minimum, din prima zi de funcționare" },
    { val: "~20 €", et: "pe lună, contul n8n, plătit direct de tine" },
    { val: "1–2 săptămâni", et: "de la contul n8n până pornesc" },
  ],
  primestiNota: "Construirea și mentenanța, în același preț lunar.",
  primesti: [
    { titlu: "Construite pentru afacerea ta", text: "Pornim de la fluxuri pe care le-am făcut și testat deja: răspunsuri, programări, reamintiri, recenzii." },
    { titlu: "În contul tău", text: "Rulează în n8n, programul care leagă aplicațiile între ele. Contul e pe numele tău." },
    { titlu: "Le reparăm când se strică", text: "Conectarea la Google expiră, Meta schimbă regulile la WhatsApp. Ne ocupăm noi, pe toată durata abonamentului." },
    { titlu: "Aflăm primii de erori", text: "Când un flux se oprește, primim alerta și remediem în cel mai scurt timp posibil." },
    { titlu: "Instrucțiunile de folosire", text: "Un document scurt, pentru a avea o imagine clară asupra automatizării." },
    { titlu: "Rămân ale tale", text: "Dacă pleci, automatizările rămân în contul tău și merg mai departe." },
    { titlu: "Datele clienților tăi, protejate", text: "Rămân în conturile tale. Semnăm contractul de prelucrare a datelor (GDPR)." },
  ],
  nuIntra: [
    "Contul n8n: aprox. 20 € pe lună, plătit direct de tine",
    "Costurile serviciilor din flux (SMS, WhatsApp Business, AI), pe conturile tale",
    "Fiecare automatizare în plus, din cele pe care le avem deja: +50 € pe lună",
    "Automatizare personalizată, făcută de la zero: stabilim prețul în urma unei analize",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui unde pierzi timp și unde pierzi clienți." },
    { nume: "Propunerea", termen: "în scris", text: "Ce face fiecare automatizare, cu ce aplicații se leagă și ce costuri externe are." },
    { nume: "Contul n8n", termen: "pe apel, împreună", text: "Îl faci pe numele tău, iar noi te ghidăm. Apoi conectăm aplicațiile." },
    { nume: "Construim și testăm", termen: "1–2 săptămâni", text: "Pe date de probă. Nimic nu ajunge la clienții tăi până când automatizarea nu e complet funcțională." },
    { nume: "Începem colaborarea", termen: "contract pe 3 luni", text: "Când îți dai OK-ul, semnăm contractul. Abonamentul începe din prima zi de funcționare a automatizării. Pe toată durata lui, reparăm și ajustăm." },
  ],
  maiSimplu: {
    titlu: "Vrei doar un mesaj automat pe WhatsApp?",
    text: "Aplicația WhatsApp Business e gratuită și are mesaj de bun venit și mesaj în afara programului. Dacă îți ajunge atât, îți spunem la apel.",
    link: "#formular",
  },
  calculator: true,
  lucrari: {
    titlu: { a: "Cum arată.", b: "Fluxuri n8n făcute de noi, capturi reale. Apasă pe una ca să o vezi mare." },
    lista: [
      { nume: "Răspuns în primul minut", poza: "/portofoliu/n8n-raspuns.webp", link: "/portofoliu/n8n-raspuns.webp", eticheta: "n8n" },
      { nume: "Reamintiri de programare", poza: "/portofoliu/n8n-reamintiri.webp", link: "/portofoliu/n8n-reamintiri.webp", eticheta: "n8n" },
      { nume: "Pacienții care n-au venit", poza: "/portofoliu/n8n-neprezentari.webp", link: "/portofoliu/n8n-neprezentari.webp", eticheta: "n8n" },
      { nume: "Lead-uri pentru o agenție imobiliară", poza: "/portofoliu/n8n-imobiliare.webp", link: "/portofoliu/n8n-imobiliare.webp", eticheta: "n8n" },
    ],
  },
  intrebari: [
    { q: "Cât costă?", a: "100 € pe lună, cu o automatizare inclusă. Fiecare în plus, din cele pe care le avem deja: +50 € pe lună. Una personalizată, făcută de la zero: stabilim prețul în urma unei analize. Separat, contul n8n: aprox. 20 € pe lună, plătit direct de tine." },
    { q: "În cât timp pornesc?", a: "În 1–2 săptămâni de la apelul în care facem împreună contul n8n." },
    { q: "De ce lunar, nu o singură dată?", a: "Automatizările se strică singure: o conectare expiră, o aplicație își schimbă regulile. În prețul lunar intră și construirea, și reparațiile." },
    { q: "Ce e n8n?", a: "Programul în care rulează automatizările. Leagă aplicațiile tale (formularul, calendarul, WhatsApp, e-mailul) și face pașii în locul tău." },
    { q: "Ce se întâmplă după cele 3 luni?", a: "Continui lună de lună sau te oprești. Dacă te oprești, automatizările rămân în contul tău, iar alertele de erori vin la tine." },
    { q: "Ce se întâmplă cu datele clienților mei?", a: "Rămân în conturile tale. Noi lucrăm în ele doar cu contractul de prelucrare a datelor semnat." },
  ],
};
