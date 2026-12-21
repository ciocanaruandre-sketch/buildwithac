// Pagina „Mentenanță”. Faptele vin din docs/2026-12-14-simplifyweb-oferta-si-demo.md („Hotărât”, pe ramura receptioner-vocal),
// din servicii/site-uri/README.md (găzduirea), din prețul schimbat de Andrei pe 2026-12-16 (40 €/lună) și din răspunsurile lui
// din 2026-12-17: domeniul nu intră, mentenanța e doar pentru site-urile făcute de noi. 2026-12-21 (Andrei): găzduirea nu mai
// intră în mentenanță; site-ul stă pe contul clientului (soluția de găzduire se alege pe client).
import type { PaginaServiciu } from "./tipuri";

export const MENTENANTA: PaginaServiciu = {
  slug: "mentenanta",
  seo: { titlu: "Mentenanță site", descriere: "Actualizări, reparații și o oră de modificări pe lună, pentru site-urile făcute de noi. Se oprește oricând." },
  cheie: "site",
  grupa: "Site-uri",
  nume: "Mentenanță",
  fraza: "Ne ocupăm de site după lansare: actualizările, reparațiile și o oră de modificări pe lună. Se oprește oricând.",
  pret: "de la 40 € / lună",
  cifre: [
    { val: "40 €", et: "pe lună, de pornire" },
    { val: "1 oră", et: "de modificări pe lună" },
    { val: "1 zi lucrătoare", et: "până îți răspundem" },
    { val: "oricând", et: "o oprești, fără perioadă minimă" },
  ],
  primestiNota: "Totul intră în prețul lunar.",
  primesti: [
    { titlu: "Actualizările tehnice", text: "Le facem noi, înainte să strice ceva." },
    { titlu: "Repararea erorilor", text: "Dacă ceva nu merge, îl reparăm. Nu se scade din ora ta." },
    { titlu: "O oră de modificări pe lună", text: "Texte, poze, prețuri, programul. Ne scrii ce vrei schimbat." },
    { titlu: "Raportul lunar", text: "Scurt, pe e-mail: câți oameni au intrat și ce au căutat în Google." },
    { titlu: "Răspuns într-o zi lucrătoare", text: "La orice cerere de modificare." },
  ],
  nuIntra: [
    "Domeniul: îl plătești tu, pe an, și rămâne pe numele tău",
    "Găzduirea: site-ul stă pe contul tău",
    "Site-urile făcute de alții: mentenanța e doar pentru site-urile noastre",
    "Modificările de peste o oră pe lună",
    "Pagini sau funcții noi",
    "Schimbarea designului",
    "Reclamele plătite",
  ],
  pasi: [
    { nume: "Pornim", termen: "de la lansare", text: "Mentenanța începe după cele 30 de zile de reparații gratuite, dacă o vrei." },
    { nume: "Ne scrii", termen: "oricând", text: "Ce modificări vrei." },
    { nume: "Răspundem", termen: "în cel mult o zi lucrătoare", text: "Facem modificările și îți trimitem link-ul să te uiți după fiecare schimbare." },
    { nume: "Raportul", termen: "în fiecare lună", text: "Pe scurt, ce s-a întâmplat pe site luna trecută." },
    { nume: "Dacă te oprești", termen: "oricând", text: "Site-ul stă pe contul tău, deci rămâne publicat." },
  ],
  maiSimplu: {
    titlu: "Nu vrei abonament?",
    text: "Nu e obligatoriu. Fără mentenanță, site-ul stă pe contul tău. Când ai nevoie de o schimbare, ne scrii și îți spunem prețul înainte.",
    link: "#formular",
  },
  intrebari: [
    { q: "Cât costă?", a: "De la 40 € pe lună. Modificările de peste o oră se ofertează separat, cu prețul spus înainte." },
    { q: "Ce intră într-o oră de modificări?", a: "Schimbări mici: texte, poze, prețuri, programul. O pagină nouă sau o funcție nouă se ofertează separat." },
    { q: "Ce scrie în raportul lunar?", a: "Câți oameni au intrat pe site și ce au căutat în Google ca să te găsească." },
    { q: "Pot să mă opresc?", a: "Oricând, fără perioadă minimă. Site-ul stă pe contul tău, deci rămâne publicat." },
    { q: "Domeniul intră în preț?", a: "Nu. Îl plătești tu, o dată pe an, și e pe numele tău de la început." },
    { q: "Găzduirea intră în preț?", a: "Nu. Site-ul stă pe contul tău, de la lansare. La apel îți spunem ce variantă ți se potrivește." },
    { q: "Faceți mentenanță și pentru un site făcut de altcineva?", a: "Nu. O facem doar pentru site-urile făcute de noi, pe care le cunoaștem bine." },
    { q: "Al cui rămâne site-ul?", a: "Al tău. Domeniul e pe numele tău de la început, cu sau fără mentenanță." },
  ],
};
