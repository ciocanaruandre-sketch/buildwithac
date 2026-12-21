// Pagina „Asistent AI / Recepționer”. 2026-12-21 (Andrei): amândoi pe pagină, la aceleași prețuri, fiecare în parte. Prețul (Andrei, 2026-12-16): construirea de la 400 € + de la 30 €/lună; gata în 1–2 săptămâni.
// WhatsApp-ul și recepționerul vocal rămân pe pagină și în nume, ca acum (Andrei, 2026-12-16).
// În cei 30 €/lună: reparații și alerte (și trecerea pe un model nou), datele firmei la zi (până la o oră/lună), verificarea
// lunară a conversațiilor. Fără perioadă minimă (Andrei, 2026-12-16).
// Ce face și ce nu face vine din servicii/automatizari/modele/asistent-site/README.md (făcut și testat).
// Asistentul pe WhatsApp și recepționerul vocal (planul 19, ramura receptioner-vocal) nu sunt construite încă.
import type { PaginaServiciu } from "./tipuri";

export const ASISTENT_AI: PaginaServiciu = {
  slug: "asistent-ai",
  seo: { titlu: "Asistent AI / Recepționer", descriere: "Asistentul răspunde pe site, la orice oră. Recepționerul răspunde la telefon, când tu nu poți. Amândoi fac programări." },
  cheie: "automatizari",
  grupa: "Automatizări și AI",
  nume: "Asistent AI / Recepționer",
  fraza: "Asistentul răspunde pe site, la orice oră. Recepționerul răspunde la telefon, când tu nu poți. Amândoi fac programări, iar ce nu știu îți trimit ție.",
  pret: "de la 400 €",
  cifre: [
    { val: "400 €", et: "construirea, pentru fiecare" },
    { val: "30 €", et: "pe lună pentru fiecare, fără perioadă minimă" },
    { val: "1–2 săptămâni", et: "asistentul; recepționerul, 2–3 săptămâni" },
    { val: "24/7", et: "răspunde și noaptea" },
  ],
  primestiNota: "Tot ce intră e scris în ofertă.",
  primesti: [
    { titlu: "Răspunsuri din datele firmei", text: "Prețuri, program, adresă, servicii. Răspunde din ce i-ai dat tu, nu din ce găsește pe internet." },
    { titlu: "Programări în calendar", text: "Caută orele libere ale oamenilor tăi și face programarea, după ce clientul spune „da”." },
    { titlu: "Se leagă de reamintiri", text: "Dacă ai și automatizarea de reamintiri, programările făcute de asistent intră în ea." },
    { titlu: "Ce nu știe, ajunge la tine", text: "Ia numele și contactul clientului și îți trimite întrebarea pe e-mail." },
    { titlu: "Spune de la început ce e", text: "La primul mesaj, spune că e asistentul virtual al firmei, nu un om." },
    { titlu: "Îl ținem în funcțiune", text: "Din abonamentul lunar: dacă nu mai răspunde, aflăm noi primii și reparăm. Când modelul AI e retras, îl trecem pe unul nou." },
    { titlu: "Datele firmei, la zi", text: "Prețuri, program, servicii, oamenii care primesc programări. Le schimbăm noi, până la o oră pe lună." },
    { titlu: "Mai bun de la o lună la alta", text: "O dată pe lună citim conversațiile. Unde n-a știut sau a greșit, îi completăm instrucțiunile și răspunsurile." },
  ],
  nuIntraTitlu: { a: "Ce NU face.", b: "Ca să nu greșească în numele tău." },
  nuIntra: [
    "Nu mută și nu anulează programări: pentru asta, clientul sună la firmă",
    "Nu cere date de care nu e nevoie (CNP, card, adresă)",
    "Nu promite prețuri, reduceri sau ore care nu sunt în setări",
    "Costul AI-ului (Claude sau ChatGPT) e pe contul tău",
    "Contul n8n, programul în care rulează asistentul: aprox. 20\u00a0€ pe lună, plătit direct de tine",
  ],
  // Recepționerul vocal: doar proba vocii e făcută (2026-12-07); construirea = planul 19, ramura receptioner-vocal.
  separat: {
    titlu: { a: "Recepționerul, la telefon.", b: "La aceleași prețuri ca asistentul." },
    lista: [
      { titlu: "Răspunde când tu nu poți", text: "Preia apelul dacă nu răspunde nimeni, dacă e ocupat sau dacă ai închis. În rest, telefonul sună la tine, ca până acum." },
      { titlu: "Face programări la telefon", text: "Propune orele libere din calendar și programează după ce clientul spune „da”." },
      { titlu: "Primești rezumatul apelului", text: "Pe e-mail: cine a sunat, ce voia și dacă trebuie sunat înapoi." },
      { titlu: "Spune din prima frază ce e", text: "Clientul știe că vorbește cu asistentul virtual al firmei." },
      { titlu: "Costul apelurilor, separat", text: "Numărul de telefon și minutele le plătești direct. Cât ar fi pe lună, îți estimăm în ofertă." },
      { titlu: "Și pe WhatsApp", text: "Asistentul poate răspunde și acolo. Îl construim după o analiză." },
    ],
  },
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui ce te întreabă clienții cel mai des și cum faci programările." },
    { nume: "Datele firmei", termen: "le strângem noi", text: "Prețuri, program, servicii, oamenii care primesc programări." },
    { nume: "Construim și testăm", termen: "pe conversații de probă", text: "Îl punem să greșească înainte să vorbească cu clienții tăi." },
    { nume: "Pornim", termen: "pe site sau la telefon", text: "Asistentul apare pe site, iar recepționerul preia apelurile la care nu răspunzi. Tu primești pe e-mail ce nu știe." },
  ],
  maiSimplu: {
    titlu: "Primești doar câteva întrebări pe zi?",
    text: "Poate îți ajunge o automatizare: un răspuns personal în primul minut și cererea pe telefonul tău. Mai simplu și mai ieftin.",
    link: "/servicii/automatizari",
    linkText: "Vezi automatizările",
  },
  simulare: "asistent",
  lucrari: {
    titlu: { a: "Ce rulează în spate.", b: "Fluxul n8n al asistentului, captură reală. Apasă pe ea ca să o vezi mare." },
    lista: [{ nume: "Asistentul de pe site", poza: "/portofoliu/n8n-asistent.webp", link: "/portofoliu/n8n-asistent.webp", eticheta: "n8n" }],
  },
  intrebari: [
    { q: "Cât costă?", a: "De la 400\u00a0€ construirea, apoi de la 30\u00a0€ pe lună pentru ajustări și verificarea conversațiilor. Prețurile sunt aceleași la asistent și la recepționer, pentru fiecare în parte. Prețul exact e în oferta scrisă. Separat, plătești direct costul AI-ului și contul n8n, programul în care rulează asistentul (aprox. 20\u00a0€ pe lună), iar la recepționer și minutele de apel." },
    { q: "Ce intră în cei 30\u00a0€ pe lună?", a: "Reparațiile, trecerea pe un model AI nou când cel vechi e retras, schimbările de prețuri și program (până la o oră pe lună) și o verificare lunară a conversațiilor. Fără perioadă minimă: oprești oricând." },
    { q: "În cât timp e gata?", a: "Asistentul, în 1–2 săptămâni de la apel. Recepționerul, în 2–3, pentru că are nevoie și de un număr de telefon pe firma ta. Strângem datele firmei, testăm pe conversații de probă, apoi pornim." },
    { q: "O să creadă clienții că vorbesc cu un om?", a: "Nu. La primul mesaj spune că e asistentul virtual al firmei." },
    { q: "Ce face când nu știe răspunsul?", a: "Nu inventează. Ia numele și contactul clientului și îți trimite întrebarea pe e-mail." },
    { q: "Poate face programări?", a: "Da, în Google Calendar, la orele libere ale oamenilor tăi. Nu mută și nu anulează programări." },
    { q: "Pe ce AI merge?", a: "Pe Claude, de la Anthropic, sau pe ChatGPT, de la OpenAI. Îl alegem la început, în funcție de ce ți se potrivește și de cost. Contul e al firmei tale." },
  ],
};
