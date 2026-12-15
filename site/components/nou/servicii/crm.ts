// Pagina „CRM”. Prețul e „ofertă fixă” (docs/2026-12-14-simplifyweb-oferta-si-demo.md, „Hotărât”).
// Ce face vine din CRM-ul nostru, live pe crm.buildwithac.ro (lead-uri, „Azi”, KPI, reclame Meta, Google Calendar, modul demo)
// și din textul serviciului de pe homepage-ul live. Ce primește un client (conturi, găzduire, personalizare) nu e hotărât.
import type { PaginaServiciu } from "./tipuri";

export const CRM_PAGINA: PaginaServiciu = {
  slug: "crm",
  cheie: "crm",
  grupa: "Vânzări",
  nume: "CRM",
  fraza: "Cererile, apelurile și programările echipei tale, într-un singur loc. Fiecare cerere intră singură și știi mereu în ce stadiu e.",
  pret: "ofertă fixă",
  cifre: [
    { val: "ofertă fixă", et: "prețul, în scris, după apel" },
    { val: "pe roluri", et: "cine sună, cine închide, cine analizează" },
    { val: "Meta", et: "cererile din reclame, urmărite" },
    { val: "Google Calendar", et: "programările intră singure" },
  ],
  primestiNota: "Tot ce intră e scris în ofertă.",
  primesti: [
    { titlu: "Cererile intră singure", text: "Din formularul de pe site și din reclame, fiecare cu sursa și stadiul ei." },
    { titlu: "Fiecare om, rolul lui", text: "Cine sună preia cererile, cine vinde închide, iar tu vezi tot." },
    { titlu: "Pagina „Azi”", text: "Fiecare om din echipă vede pe cine are de sunat și ce urmează." },
    { titlu: "Programările în Google Calendar", text: "Ce se programează în CRM apare în calendarul omului." },
    { titlu: "Cifrele echipei", text: "Câte cereri, câte programări, câte vânzări, pe fiecare om și pe fiecare lună." },
    { titlu: "Reclamele Meta, urmărite", text: "Afli din ce reclamă vine fiecare cerere și cât te costă una." },
    { titlu: "Lista „Nu mai sunați”", text: "Cine a cerut să nu mai fie sunat nu mai apare la nimeni." },
  ],
  nuIntra: [
    "Reclamele în sine: bugetul și administrarea lor",
    "Oamenii care sună: CRM-ul îi organizează, nu îi înlocuiește",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui cum vinzi azi: de unde vin cererile, cine sună, unde se pierd." },
    { nume: "Demo-ul", termen: "pe date inventate", text: "Îți arătăm CRM-ul nostru pe date de probă, nu pe ale altor firme." },
    { nume: "Oferta", termen: "în scris", text: "Ce intră, cât costă și când e gata. Prețul nu mai crește." },
    { nume: "Îl pregătim pentru echipa ta", termen: "termenul în ofertă", text: "Conturile oamenilor, sursele cererilor, etapele vânzării." },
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
    { q: "Cât costă?", a: "Îți facem o ofertă fixă după apel, cu prețul scris. Nu mai crește." },
    { q: "Pentru cine e?", a: "Pentru firmele cu oameni care sună și vând: agenții imobiliare, clinici, echipe de vânzări." },
    { q: "Pot să-l văd înainte?", a: "Da. Îți arătăm CRM-ul nostru pe date inventate, pe apel." },
    { q: "Se leagă de reclamele mele?", a: "Da, de reclamele Meta: vezi din ce reclamă vine fiecare cerere." },
  ],
  deHotarat: [
    "Ce primește clientul: o copie a CRM-ului nostru, adaptată, sau ceva făcut de la zero?",
    "Unde stă și pe numele cui (contul de bază de date, găzduirea, domeniul).",
    "Prețul: o sumă fixă, un abonament lunar sau amândouă? Câți oameni intră?",
    "Termenul și ce ne trebuie de la client.",
  ],
};
