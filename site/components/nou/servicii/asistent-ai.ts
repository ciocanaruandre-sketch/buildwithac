// Pagina „Asistent AI și recepționer”. Prețul e „ofertă fixă” (docs/2026-12-14-simplifyweb-oferta-si-demo.md, „Hotărât”).
// Ce face și ce nu face vine din servicii/automatizari/modele/asistent-site/README.md (făcut și testat).
// Asistentul pe WhatsApp și recepționerul vocal (planul 19, ramura receptioner-vocal) nu sunt construite: stau la „de hotărât”.
import type { PaginaServiciu } from "./tipuri";

export const ASISTENT_AI: PaginaServiciu = {
  slug: "asistent-ai",
  cheie: "automatizari",
  grupa: "Automatizări și AI",
  nume: "Asistent AI și recepționer",
  fraza: "Răspunde clienților tăi pe site, la orice oră, din datele firmei tale. Face programări. Ce nu știe, îți trimite ție.",
  pret: "ofertă fixă",
  cifre: [
    { val: "ofertă fixă", et: "prețul, în scris, după apel" },
    { val: "24/7", et: "răspunde și noaptea" },
    { val: "pe site", et: "o fereastră de chat pe pagina ta" },
    { val: "programări", et: "le face singur, în calendarul tău" },
  ],
  primestiNota: "Tot ce intră e scris în ofertă.",
  primesti: [
    { titlu: "Răspunsuri din datele firmei", text: "Prețuri, program, adresă, servicii. Răspunde din ce i-ai dat tu, nu din ce găsește pe internet." },
    { titlu: "Programări în calendar", text: "Caută orele libere ale oamenilor tăi și face programarea, după ce clientul spune „da”." },
    { titlu: "Confirmări și reamintiri", text: "Programările făcute de asistent primesc reamintirea ca oricare alta." },
    { titlu: "Ce nu știe, ajunge la tine", text: "Ia numele și contactul omului și îți trimite întrebarea pe e-mail." },
    { titlu: "Spune de la început ce e", text: "La primul mesaj, spune că e asistentul virtual al firmei, nu un om." },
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
    { q: "Cât costă?", a: "Îți facem o ofertă fixă după apel, cu prețul scris. Separat, costul AI-ului, pe contul tău." },
    { q: "O să creadă clienții că vorbesc cu un om?", a: "Nu. La primul mesaj spune că e asistentul virtual al firmei." },
    { q: "Ce face când nu știe răspunsul?", a: "Nu inventează. Ia numele și contactul omului și îți trimite întrebarea pe e-mail." },
    { q: "Poate face programări?", a: "Da, în Google Calendar, la orele libere ale oamenilor tăi. Nu mută și nu anulează programări." },
    { q: "Pe ce AI merge?", a: "Pe Claude, de la Anthropic, cu cheia firmei tale." },
  ],
  deHotarat: [
    "Prețul: o sumă fixă, un abonament lunar sau amândouă?",
    "Asistentul pe WhatsApp nu e construit încă: rămâne pe pagină?",
    "Recepționerul la telefon e doar proiectat (planul 19): rămâne pe pagină și în nume?",
    "Termenul de construire.",
  ],
};
