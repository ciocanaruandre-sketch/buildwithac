// Pagina „CRM”.
// Ce face vine din CRM-ul nostru, live pe crm.buildwithac.ro (lead-uri, „Azi”, KPI, reclame Meta, Google Calendar, modul demo)
// și din textul serviciului de pe homepage-ul live. 2026-12-17 (Andrei): pornim de la CRM-ul nostru, personalizat pentru fiecare
// echipă, nu de la zero; CRM-ul rămâne al nostru, dar fiecare client are baza lui de date; 2–3 săptămâni; prețul propus:
// 400–500 € la început + 15–20 € pe lună de utilizator (pe pagină: „de la”); un clip-tutorial cu CRM-ul vine la „Cum arată”.
// Varianta B (Andrei, 2026-12-17): găzduim noi totul, o bază de date pe client, cu un cont de Admin al nostru în CRM-ul lui;
// la plecare, clientul primește datele lui; contractul de prelucrare a datelor (GDPR).
import type { PaginaServiciu } from "./tipuri";

export const CRM_PAGINA: PaginaServiciu = {
  slug: "crm",
  cheie: "crm",
  grupa: "Vânzări",
  nume: "CRM",
  fraza: "CRM-ul echipei tale de vânzări: cererile, apelurile și programările, într-un singur loc. Pornim de la al nostru și îl potrivim pe felul în care vindeți voi.",
  pret: "de la 400 €",
  cifre: [
    { val: "400 €", et: "la început, de pornire" },
    { val: "15 €", et: "pe lună, de fiecare om din echipă" },
    { val: "2–3 săptămâni", et: "până îl folosește echipa" },
    { val: "doar a ta", et: "baza de date, separată de alți clienți" },
  ],
  primestiNota: "Personalizarea la început, apoi un preț lunar pe om.",
  primesti: [
    { titlu: "Un CRM care merge deja", text: "Pornim de la CRM-ul nostru, folosit și testat, nu de la o foaie albă." },
    { titlu: "Potrivit pe echipa ta", text: "Etapele vânzării, sursele cererilor și rolurile, cum lucrați voi." },
    { titlu: "Baza de date doar a ta", text: "Datele firmei tale stau separat de ale altor clienți." },
    { titlu: "Găzduit de noi", text: "Fără conturi tehnice de făcut și fără alte facturi. Plătești doar oamenii care îl folosesc." },
    { titlu: "Ajustări pe parcurs", text: "Avem un cont de administrator în CRM-ul tău: schimbăm etape, setări și conturi când ne ceri." },
    { titlu: "Cererile intră singure", text: "Din formularul de pe site și din reclame, fiecare cu sursa și stadiul ei." },
    { titlu: "Fiecare om, rolul lui", text: "Cine sună preia cererile, cine vinde închide, iar tu vezi tot." },
    { titlu: "Pagina „Azi”", text: "Fiecare om din echipă vede pe cine are de sunat și ce urmează." },
    { titlu: "Programările în Google Calendar", text: "Ce se programează în CRM apare în calendarul omului." },
    { titlu: "Cifrele echipei", text: "Câte cereri, câte programări, câte vânzări, pe fiecare om și pe fiecare lună." },
    { titlu: "Reclamele Meta, urmărite", text: "Afli din ce reclamă vine fiecare cerere și cât te costă una." },
  ],
  nuIntra: [
    "Un CRM făcut de la zero: pornim mereu de la al nostru",
    "Reclamele în sine: bugetul și administrarea lor",
    "Oamenii care sună: CRM-ul îi organizează, nu îi înlocuiește",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui cum vindeți azi: de unde vin cererile, cine sună, unde se pierd." },
    { nume: "Îl vezi", termen: "înainte de plată", text: "Îți arătăm CRM-ul nostru pe date inventate și stabilim ce schimbăm pentru voi." },
    { nume: "Oferta", termen: "în scris", text: "Ce personalizăm, câți oameni intră și cât costă. Prețul nu mai crește." },
    { nume: "Îl potrivim", termen: "2–3 săptămâni", text: "Etapele, sursele cererilor, conturile oamenilor, baza de date a firmei." },
    { nume: "Pornim", termen: "plătești pe om, lunar", text: "Echipa îl folosește. Un om nou în echipă înseamnă încă un cont." },
  ],
  maiSimplu: {
    titlu: "Lucrezi singur, fără echipă de vânzări?",
    text: "Atunci probabil nu-ți trebuie un CRM. Îți pot ajunge automatizările: cererile vin pe telefonul tău, iar programările intră singure în calendar.",
    link: "/nou/servicii/automatizari",
    linkText: "Vezi automatizările",
  },
  lucrari: {
    titlu: { a: "Cum arată.", b: "CRM-ul nostru, în modul demo, cu date inventate." },
    lista: [{ nume: "Pagina Lead-uri", poza: "/portofoliu/crm.webp", eticheta: "Date demo" }],
  },
  intrebari: [
    { q: "Cât costă?", a: "De la 400 € la început, pentru personalizare. Apoi de la 15 € pe lună pentru fiecare om din echipă care îl folosește." },
    { q: "Cât durează?", a: "2–3 săptămâni de la apel până îl folosește echipa." },
    { q: "Îl faceți de la zero?", a: "Nu. Pornim de la CRM-ul nostru, care merge deja, și îl potrivim pe felul în care vindeți voi. Așa e gata mai repede și costă mai puțin." },
    { q: "Pot să-l văd înainte?", a: "Da. Îți arătăm CRM-ul nostru pe date inventate, pe apel, înainte să plătești ceva." },
    { q: "Ce se întâmplă cu datele mele?", a: "Stau într-o bază de date doar a firmei tale, separată de alți clienți. Semnăm contractul de prelucrare a datelor (GDPR)." },
    { q: "Ce se întâmplă dacă renunț?", a: "Îți dăm toate datele tale, într-un fișier pe care îl poți deschide oriunde. CRM-ul rămâne al nostru." },
    { q: "Se leagă de reclamele mele?", a: "Da, de reclamele Meta: vezi din ce reclamă vine fiecare cerere." },
  ],
  deHotarat: [
    "Prețul exact: 400 sau 500 € la început, 15 sau 20 € pe om pe lună? Un minim lunar (de ex. 3 oameni)?",
    "Clipul-tutorial cu CRM-ul (îl face Andrei) vine la „Cum arată”.",
  ],
};
