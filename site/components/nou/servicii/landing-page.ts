// Pagina „Landing page”. Faptele vin din docs/2026-12-14-simplifyweb-oferta-si-demo.md („Hotărât”, pe ramura receptioner-vocal)
// și din prețul mentenanței schimbat de Andrei pe 2026-12-16 (40 €/lună). Textele se reiau la final.
import { LUCRARI_CONCEPTE } from "./site-de-prezentare";
import type { PaginaServiciu } from "./tipuri";

export const LANDING_PAGE: PaginaServiciu = {
  slug: "landing-page",
  cheie: "site",
  grupa: "Site-uri",
  nume: "Landing page",
  fraza: "O singură pagină pentru o ofertă sau o campanie, cu un singur buton clar. O vezi înainte să plătești.",
  pret: "de la 300 €",
  cifre: [
    { val: "300 €", et: "prețul de pornire" },
    { val: "1–2 săptămâni", et: "de la primirea materialelor" },
    { val: "1 pagină", et: "pentru o singură ofertă" },
    { val: "30 de zile", et: "reparăm gratuit orice eroare" },
  ],
  primesti: [
    { titlu: "O pagină, o singură acțiune", text: "Tot ce e pe pagină duce spre același buton: să te sune, să-ți scrie sau să lase datele." },
    { titlu: "O vezi înainte de plată", text: "Pe telefonul tău, cu textele tale. Abia apoi hotărăști." },
    { titlu: "Textele de vânzare scrise de noi", text: "Tu ne spui oferta și cui i se adresează. Noi scriem, tu aprobi." },
    { titlu: "Gândită întâi pentru telefon", text: "Cei mai mulți vin din reclame, de pe telefon." },
    { titlu: "Formular, apel și WhatsApp", text: "Omul alege cum te contactează, dintr-o atingere." },
    { titlu: "Domeniul pe numele tău", text: "Adresa paginii e a ta de la început. Pleci oricând cu ea." },
    { titlu: "Google Analytics și bannerul de cookie-uri", text: "Vezi câți oameni intră și de unde, cu acordul lor." },
    { titlu: "Urmărirea reclamelor Meta", text: "Inclusă dacă faci reclame: afli câte cereri vin din fiecare reclamă." },
  ],
  nuIntra: [
    "Înscrierea în Google (o pagină de campanie trăiește din reclame și link-uri)",
    "Pagini în plus: pentru asta e site-ul de prezentare",
    "Funcții noi după ce ai aprobat pagina",
    "Schimbarea designului aprobat",
    "Reclamele plătite: bugetul și administrarea lor",
  ],
  pasi: [
    { nume: "Apelul", termen: "gratuit", text: "Ne spui oferta, cui i se adresează și de unde vin oamenii. Tu nu pregătești nimic." },
    { nume: "Prima variantă", termen: "în 2–3 zile lucrătoare", text: "Facem pagina cu textele tale, nu cu exemple." },
    { nume: "O încerci", termen: "înainte de plată", text: "O vezi pe telefonul tău. Dacă nu e ce ți-ai dorit, ne oprim aici." },
    { nume: "Ajustăm", termen: "2 runde incluse", text: "Schimbăm ce nu-ți place, până e gata de reclamă." },
    { nume: "Predăm", termen: "în 1–2 săptămâni", text: "Pagina e publicată, domeniul e pe numele tău. 30 de zile reparăm gratuit orice eroare." },
  ],
  maiSimplu: {
    eticheta: "Când ai nevoie de mai mult",
    titlu: "Ai mai multe servicii de prezentat?",
    text: "O pagină de campanie vinde un singur lucru. Pentru firmă, cu servicii, prețuri și contact, îți trebuie un site de prezentare: până la 5 pagini, de la 450 €.",
    link: "/nou/servicii/site-de-prezentare",
    linkText: "Vezi site-ul de prezentare",
  },
  lucrari: LUCRARI_CONCEPTE,
  intrebari: [
    { q: "Cât costă?", a: "De la 300 €. Prețul exact îl afli în oferta scrisă, după apel, și nu mai crește." },
    { q: "Cât durează?", a: "1–2 săptămâni de la primirea materialelor de la tine." },
    { q: "Prin ce diferă de un site de prezentare?", a: "Are o singură pagină și un singur scop: o ofertă, un buton. Site-ul de prezentare arată toată firma, pe până la 5 pagini." },
    { q: "O să apară în Google?", a: "Nu o înscriem în Google. O pagină de campanie primește oameni din reclame și din link-uri, nu din căutări." },
    { q: "Vă ocupați și de reclame?", a: "Urmărirea reclamelor Meta e inclusă, ca să vezi ce aduce fiecare reclamă. Reclamele în sine, bugetul și administrarea lor nu intră." },
    { q: "Ce se întâmplă după lansare?", a: "30 de zile reparăm gratuit orice eroare. Apoi mentenanța e opțională, de la 40 € pe lună." },
  ],
};
