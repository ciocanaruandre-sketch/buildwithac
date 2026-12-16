// Pagina „Asistent AI și recepționer”. Prețul (Andrei, 2026-12-16): construirea de la 400 € + de la 30 €/lună; gata în 1–2 săptămâni.
// WhatsApp-ul și recepționerul vocal rămân pe pagină și în nume, ca acum (Andrei, 2026-12-16).
// În cei 30 €/lună: reparații și alerte (și trecerea pe un model nou), datele firmei la zi (până la o oră/lună), verificarea
// lunară a conversațiilor. Fără perioadă minimă (Andrei, 2026-12-16).
// Ce face și ce nu face vine din servicii/automatizari/modele/asistent-site/README.md (făcut și testat).
// Asistentul pe WhatsApp și recepționerul vocal (planul 19, ramura receptioner-vocal) nu sunt construite: stau la „de hotărât”.
import type { PaginaServiciu } from "./tipuri";

export const ASISTENT_AI: PaginaServiciu = {
  slug: "asistent-ai",
  cheie: "automatizari",
  grupa: "Automatizări și AI",
  nume: "Asistent AI și recepționer",
  fraza: "Răspunde clienților tăi pe site, la orice oră, din datele firmei tale. Face programări. Ce nu știe, îți trimite ție.",
  pret: "de la 400 €",
  cifre: [
    { val: "400 €", et: "construirea, de pornire" },
    { val: "30 €", et: "pe lună, fără perioadă minimă" },
    { val: "1–2 săptămâni", et: "de la apel până pornește" },
    { val: "24/7", et: "răspunde și noaptea" },
  ],
  primestiNota: "Tot ce intră e scris în ofertă.",
  primesti: [
    { titlu: "Răspunsuri din datele firmei", text: "Prețuri, program, adresă, servicii. Răspunde din ce i-ai dat tu, nu din ce găsește pe internet." },
    { titlu: "Programări în calendar", text: "Caută orele libere ale oamenilor tăi și face programarea, după ce clientul spune „da”." },
    { titlu: "Confirmări și reamintiri", text: "Programările făcute de asistent primesc reamintirea ca oricare alta." },
    { titlu: "Ce nu știe, ajunge la tine", text: "Ia numele și contactul omului și îți trimite întrebarea pe e-mail." },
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
    "Costul AI-ului (Claude, de la Anthropic) e pe contul tău",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui ce te întreabă clienții cel mai des și cum faci programările." },
    { nume: "Datele firmei", termen: "le strângem noi", text: "Prețuri, program, servicii, oamenii care primesc programări." },
    { nume: "Construim și testăm", termen: "pe conversații de probă", text: "Îl punem să greșească înainte să vorbească cu clienții tăi." },
    { nume: "Pornim", termen: "pe site-ul tău", text: "Fereastra de chat apare pe site. Tu primești pe e-mail ce nu știe." },
  ],
  maiSimplu: {
    titlu: "Primești doar câteva întrebări pe zi?",
    text: "Poate îți ajunge o automatizare: un răspuns personal în primul minut și cererea pe telefonul tău. Mai simplu și mai ieftin.",
    link: "/nou/servicii/automatizari",
    linkText: "Vezi automatizările",
  },
  simulare: "asistent",
  intrebari: [
    { q: "Cât costă?", a: "De la 400\u00a0€ construirea, apoi de la 30\u00a0€ pe lună pentru ajustări și verificarea conversațiilor. Prețul exact e în oferta scrisă. Separat, costul AI-ului, pe contul tău." },
    { q: "Ce intră în cei 30\u00a0€ pe lună?", a: "Reparațiile, trecerea pe un model AI nou când cel vechi e retras, schimbările de prețuri și program (până la o oră pe lună) și o verificare lunară a conversațiilor. Fără perioadă minimă: oprești oricând." },
    { q: "În cât timp e gata?", a: "În 1–2 săptămâni de la apel: strângem datele firmei, îl testăm pe conversații de probă, apoi pornește pe site." },
    { q: "O să creadă clienții că vorbesc cu un om?", a: "Nu. La primul mesaj spune că e asistentul virtual al firmei." },
    { q: "Ce face când nu știe răspunsul?", a: "Nu inventează. Ia numele și contactul omului și îți trimite întrebarea pe e-mail." },
    { q: "Poate face programări?", a: "Da, în Google Calendar, la orele libere ale oamenilor tăi. Nu mută și nu anulează programări." },
    { q: "Pe ce AI merge?", a: "Pe Claude, de la Anthropic, cu cheia firmei tale." },
  ],
};
