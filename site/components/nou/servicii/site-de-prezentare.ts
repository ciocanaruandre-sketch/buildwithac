// Pagina „Site de prezentare”. Faptele vin din docs/2026-12-14-simplifyweb-oferta-si-demo.md („Hotărât”)
// și din prețul schimbat de Andrei pe 2026-12-16 (450 €; mentenanța 40 €/lună). Textele se reiau la final.
import { CONCEPTE, PASI } from "../date";
import type { Lucrare, PaginaServiciu } from "./tipuri";

/** Site-urile-concept, mereu etichetate „Concept” (le folosește și landing page-ul). */
export const LUCRARI_CONCEPTE: { titlu: { a: string; b: string }; lista: Lucrare[] } = {
  titlu: { a: "Cum arată.", b: "Site-uri-concept făcute de noi, nu clienți inventați." },
  lista: CONCEPTE.map((c) => ({ ...c, eticheta: "Concept" })),
};

export const SITE_PREZENTARE: PaginaServiciu = {
  slug: "site-de-prezentare",
  cheie: "site",
  grupa: "Site-uri",
  nume: "Site de prezentare",
  fraza: "Până la 5 pagini făcute pentru firma ta, cu textele scrise de noi. Prima pagină o vezi înainte să plătești.",
  pret: "de la 450 €",
  cifre: [
    { val: "450 €", et: "prețul de pornire" },
    { val: "2–3 săptămâni", et: "de la primirea materialelor" },
    { val: "până la 5", et: "pagini făcute pentru firma ta" },
    { val: "30 de zile", et: "reparăm gratuit orice eroare" },
  ],
  primesti: [
    { titlu: "Până la 5 pagini", text: "Făcute pentru firma ta, nu un șablon cu logo-ul schimbat." },
    { titlu: "Prima pagină înainte de plată", text: "O vezi pe telefonul tău. Abia apoi hotărăști." },
    { titlu: "Textele scrise de noi", text: "Tu ne spui ce faci și cui vinzi. Noi scriem, tu aprobi." },
    { titlu: "Gândit întâi pentru telefon", text: "De acolo vin cei mai mulți clienți ai unei firme mici." },
    { titlu: "Apel și WhatsApp pe fiecare pagină", text: "Omul te contactează dintr-o atingere, de oriunde din site." },
    { titlu: "Formular de contact", text: "Cererile ajung la tine, cu numele și telefonul omului." },
    { titlu: "Domeniul pe numele tău", text: "Adresa site-ului e a ta de la început. Pleci oricând cu ea." },
    { titlu: "Google Analytics și bannerul de cookie-uri", text: "Vezi câți oameni intră și de unde, cu acordul lor." },
    { titlu: "Înscrierea în Google", text: "Search Console, harta site-ului și cererea de indexare, ca site-ul să apară în căutări." },
  ],
  nuIntra: [
    "Pagini peste cele 5",
    "Funcții noi după ce ai aprobat site\u2011ul",
    "Schimbarea designului aprobat",
    "Ședințe foto",
    "Reclame plătite",
  ],
  pasi: PASI,
  maiSimplu: {
    titlu: "Ai o singură ofertă de promovat?",
    text: "Pentru o campanie sau o reclamă îți ajunge un landing page: o singură pagină, gata în 1–2 săptămâni, de la 300\u00a0€. Îți spunem sincer la apel ce ți se potrivește.",
    link: "#formular",
  },
  lucrari: LUCRARI_CONCEPTE,
  intrebari: [
    { q: "Cât costă?", a: "De la 450\u00a0€. Prețul exact îl afli în oferta scrisă, după apel, și nu mai crește." },
    { q: "Cât durează?", a: "2–3 săptămâni de la primirea materialelor de la tine. Ce ne trebuie îți spunem la apel." },
    { q: "Cine scrie textele?", a: "Noi. Tu ne spui ce faci și cui vinzi, apoi aprobi ce am scris." },
    { q: "Al cui e domeniul?", a: "Al tău. Îl înregistrăm pe numele tău de la început." },
    { q: "Pot vedea site-ul înainte să plătesc?", a: "Da. Facem întâi prima pagină, cu textele tale. Dacă nu e ce ți-ai dorit, ne oprim acolo." },
    { q: "Ce modificări intră?", a: "Două runde de modificări. Ce vine după aprobare, ca pagini sau funcții noi, se ofertează separat." },
    { q: "Ce se întâmplă după lansare?", a: "30 de zile reparăm gratuit orice eroare. Apoi mentenanța e opțională, de la 40\u00a0€ pe lună. Fără ea, site-ul stă pe contul tău gratuit." },
  ],
};
