// Pagina „CRM”.
// Ce face vine din CRM-ul nostru, live pe crm.buildwithac.ro (lead-uri, „Azi”, KPI, reclame Meta, Google Calendar, modul demo)
// și din textul serviciului de pe homepage-ul live. 2026-12-17 (Andrei): pornim de la CRM-ul nostru, personalizat pentru fiecare
// echipă, nu de la zero; CRM-ul rămâne al nostru, dar fiecare client are baza lui de date; 2–3 săptămâni; prețul propus:
// hotărât apoi: 500 € la început („de la”), 20 € pe lună de utilizator, minimum 3 utilizatori; un clip-tutorial cu CRM-ul vine la „Cum arată”.
// Varianta B (Andrei, 2026-12-17): găzduim noi totul, o bază de date pe client, cu un cont de Admin al nostru în CRM-ul lui;
// la plecare, clientul primește datele lui; contractul de prelucrare a datelor (GDPR).
import type { PaginaServiciu } from "./tipuri";

export const CRM_PAGINA: PaginaServiciu = {
  slug: "crm",
  seo: { titlu: "CRM pentru echipe de vânzări", descriere: "Cererile, apelurile și programările echipei, într-un singur loc. Pornim de la CRM-ul nostru și îl adaptăm afacerii tale." },
  cheie: "crm",
  grupa: "Vânzări",
  nume: "CRM",
  fraza: "Un sistem complet pentru echipa ta de vânzări. Pornim de la CRM-ul nostru și îl adaptăm în funcție de modul de operare al afacerii tale.",
  pret: "de la 500 €",
  cifre: [
    { val: "500 €", et: "la început, de pornire" },
    { val: "20 €", et: "pe lună de utilizator, minimum 3" },
    { val: "2–3 săptămâni", et: "până îl folosește echipa" },
    { val: "doar a ta", et: "baza de date, separată de alți clienți" },
  ],
  primestiNota: "Personalizarea la început, apoi un preț lunar pe utilizator.",
  primesti: [
    { titlu: "Un CRM complet funcțional", text: "Pornim de la CRM-ul nostru și îl ajustăm conform cerințelor tale." },
    { titlu: "Potrivit pentru echipa ta", text: "Etapele vânzării, sursele cererilor și rolurile, în funcție de modalitatea de lucru." },
    { titlu: "Baza de date doar a ta", text: "Datele firmei sunt private și securizate." },
    { titlu: "Găzduit de noi", text: "Fără conturi tehnice de făcut și fără alte facturi. Plătești doar pentru cei care îl folosesc." },
    { titlu: "Ajustări pe parcurs", text: "Avem un cont de administrator în CRM-ul tău: schimbăm etape, setări și conturi când este nevoie." },
    { titlu: "Cererile intră în mod automat", text: "Din formularul de pe site, inclusiv cele venite din reclame, fiecare cu sursa și stadiul ei." },
    { titlu: "Fiecare coleg, rolul lui", text: "Cine sună preia cererile, cine vinde închide, iar tu vezi tot." },
    { titlu: "Pagina „Azi”", text: "Fiecare coleg vede pe cine are de sunat și ce urmează." },
    { titlu: "Programările în Google Calendar", text: "Ce se programează în CRM apare în calendarul colegului care are discuția." },
    { titlu: "Cifrele echipei", text: "Câte cereri, câte programări, câte vânzări, pentru fiecare coleg și pentru fiecare lună." },
    { titlu: "Reclamele Meta, urmărite", text: "Afli din ce reclamă vine fiecare cerere și cât te costă una." },
  ],
  nuIntra: [
    "Un CRM făcut de la zero: pornim mereu de la al nostru",
    "Reclamele în sine: bugetul și administrarea lor",
    "Echipa care sună: CRM-ul o organizează, nu o înlocuiește",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui modul de operare al afacerii tale: cum vindeți, de unde vin cererile, cine sună, unde se pierd." },
    { nume: "Îl vezi", termen: "înainte de plată", text: "Îți arătăm CRM-ul nostru pe date inventate și stabilim ce schimbăm pentru voi." },
    { nume: "Oferta", termen: "în scris", text: "Ce personalizăm, câți utilizatori intră și cât costă. Prețul nu mai crește." },
    { nume: "Îl adaptăm", termen: "2–3 săptămâni", text: "Etapele, sursele cererilor, conturile colegilor, baza de date a firmei." },
    { nume: "Începem colaborarea", termen: "plătești pe utilizator, lunar", text: "Fiecare utilizator are propriul cont și atribuții în funcție de rolul acestuia." },
  ],
  maiSimplu: {
    titlu: "Lucrezi singur, fără echipă de vânzări?",
    text: "Atunci probabil nu-ți trebuie un CRM. Îți pot ajunge automatizările: cererile vin pe telefonul tău, iar programările intră în mod automat în calendar.",
    link: "/nou/servicii/automatizari",
    linkText: "Vezi automatizările",
  },
  lucrari: {
    titlu: { a: "Cum arată.", b: "CRM-ul nostru, în modul demo, cu date inventate." },
    lista: [{ nume: "Pagina Lead-uri", poza: "/portofoliu/crm-lead-uri.webp", eticheta: "Date demo" }],
  },
  intrebari: [
    { q: "Cât costă?", a: "De la 500 € la început, pentru personalizare. Apoi 20 € pe lună pentru fiecare utilizator, minimum 3." },
    { q: "Cât durează?", a: "2–3 săptămâni de la apel până îl folosește echipa." },
    { q: "Îl faceți de la zero?", a: "Nu. Pornim de la CRM-ul nostru, complet funcțional, și îl adaptăm în funcție de modul de operare al afacerii tale. Așa e gata mai repede și costă mai puțin." },
    { q: "Pot să-l văd înainte?", a: "Da. Îți arătăm CRM-ul nostru pe date inventate, pe apel, înainte să plătești ceva." },
    { q: "Ce se întâmplă cu datele mele?", a: "Stau într-o bază de date doar a firmei tale, separată de alți clienți. Semnăm contractul de prelucrare a datelor (GDPR)." },
    { q: "Ce se întâmplă dacă renunț?", a: "Îți dăm toate datele tale, într-un fișier pe care îl poți deschide oriunde. CRM-ul rămâne al nostru." },
    { q: "Se leagă de reclamele mele?", a: "Da, de reclamele Meta care duc la formularul de pe site: vezi din ce reclamă vine fiecare cerere." },
  ],
  deHotarat: [
    "Clipul-tutorial cu CRM-ul (îl face Andrei) vine la „Cum arată”.",
  ],
};
