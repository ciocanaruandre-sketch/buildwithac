// Textele homepage-ului nou (ruta ascunsă /nou, stilul B3 ales pe 2026-12-15).
// Prețurile și termenele vin din docs/2026-12-14-simplifyweb-oferta-si-demo.md („Hotărât”). Nu inventăm cifre.
// Scenele din fereastră sunt simulări, cu date fictive, și sunt marcate așa pe pagină.

/** Lucruri încă nehotărâte, de înlocuit înainte de lansare. */
export const DE_COMPLETAT = {
  /** Numărul de WhatsApp Business nu e încă în lib/config.ts: butonul duce deocamdată la final. */
  whatsapp: "#final",
} as const;

export const EROU = {
  eticheta: "Site-uri și automatizări",
  pentru: "pentru firme mici",
  titlu1: "Site-ul firmei tale, gata în 2–3 săptămâni.",
  titlu2: "Prima pagină o vezi",
  cheie: "înainte să plătești.",
  text: "Facem site-uri și automatizări pentru cafenele, saloane, clinici și agenții imobiliare. De la 450 €, cu prețul scris în ofertă.",
  bife: ["Fără obligații", "Răspuns într-o zi lucrătoare", "Domeniul pe numele tău"],
} as const;

export const PROMISIUNI = [
  { semn: "proba", titlu: "Prima pagină înainte de plată", text: "O vezi și o încerci. Abia apoi hotărăști." },
  { semn: "pret", titlu: "Prețul din ofertă nu crește", text: "Ce scrie în oferta semnată, atât plătești." },
  { semn: "cheie", titlu: "Domeniul și conturile sunt ale tale", text: "Pe numele tău, de la început. Pleci oricând cu ele." },
  { semn: "zi", titlu: "Răspuns într-o zi lucrătoare", text: "La mesaje, la formular și la cereri de modificare." },
] as const;

export type Serviciu = { nr: number; slug: string; nume: string; ce: string; pret: string };
export const GRUPE: { nume: string; servicii: Serviciu[] }[] = [
  {
    nume: "Site-uri",
    servicii: [
      { nr: 1, slug: "site-de-prezentare", nume: "Site de prezentare", ce: "Până la 5 pagini, cu textele scrise de noi. Gata în 2–3 săptămâni.", pret: "de la 450 €" },
      { nr: 2, slug: "landing-page", nume: "Landing page", ce: "O singură pagină pentru o ofertă sau o campanie. Gata în 1–2 săptămâni.", pret: "de la 300 €" },
      { nr: 3, slug: "mentenanta", nume: "Mentenanță", ce: "Găzduirea, actualizările și o oră de modificări pe lună. Se oprește oricând.", pret: "de la 40 € / lună" },
    ],
  },
  {
    nume: "Automatizări și AI",
    servicii: [
      { nr: 4, slug: "automatizari", nume: "Automatizări", ce: "Răspunsurile, programările și reamintirile pleacă singure. Minimum 3 luni, plus contul n8n (aprox. 20 € pe lună).", pret: "de la 100 € / lună" },
      { nr: 5, slug: "asistent-ai", nume: "Asistent AI și recepționer", ce: "Răspunde pe site, pe WhatsApp sau la telefon când tu nu poți.", pret: "de la 400 €" },
    ],
  },
  {
    nume: "Vânzări",
    servicii: [
      { nr: 6, slug: "crm", nume: "CRM", ce: "Cererile, apelurile și programările echipei, într-un singur loc. Plus 20 € pe lună de om, minimum 3.", pret: "de la 500 €" },
    ],
  },
];

/** Pașii (fostele nume din „Acul” erau metafore de croitorie; acum spun direct ce se întâmplă). */
export const PASI = [
  { nume: "Apelul", termen: "gratuit", text: "Ne spui ce faci, cui vinzi și ce te încurcă. Noi întrebăm, tu nu pregătești nimic." },
  { nume: "Prima pagină", termen: "în 2–3 zile lucrătoare", text: "Facem prima pagină a site-ului tău, cu textele tale, nu cu exemple." },
  { nume: "O încerci", termen: "înainte de plată", text: "O vezi pe telefonul tău. Dacă nu e ce ți-ai dorit, ne oprim aici." },
  { nume: "Ajustăm", termen: "2 runde incluse", text: "Schimbăm ce nu-ți place. Apoi facem restul paginilor." },
  { nume: "Predăm", termen: "în 2–3 săptămâni", text: "Site-ul e live, domeniul e pe numele tău. 30 de zile reparăm gratuit orice eroare." },
] as const;

/* ---------- scenele din fereastră: o singură cerere, urmărită de la început la sfârșit ---------- */

export type Meniu = "cereri" | "mesaje" | "calendar" | "clienti" | "recenzii";

export const MENIU: { id: Meniu; nume: string }[] = [
  { id: "cereri", nume: "Cereri" },
  { id: "mesaje", nume: "Mesaje" },
  { id: "calendar", nume: "Calendar" },
  { id: "clienti", nume: "Pacienți" },
  { id: "recenzii", nume: "Recenzii" },
];

/** durata în milisecunde: cât stă scena pe ecran înainte să treacă la următoarea */
export const SCENE: { meniu: Meniu; eticheta: string; durata: number }[] = [
  { meniu: "cereri", eticheta: "O cerere nouă, la 21:47", durata: 4600 },
  { meniu: "mesaje", eticheta: "Răspunsul pleacă singur", durata: 7600 },
  { meniu: "calendar", eticheta: "Programarea intră în calendar", durata: 5200 },
  { meniu: "clienti", eticheta: "Pacientul ajunge în CRM", durata: 5000 },
  { meniu: "recenzii", eticheta: "După vizită, cererea de recenzie", durata: 6200 },
];

export const CLIENT = { nume: "Mihai D.", initiale: "MD" } as const;

export const CERERI = [
  { sursa: "WhatsApp", nume: "Ioana P.", text: "Mă doare o măsea. Aveți loc mâine?", ora: "20:58" },
  { sursa: "Instagram", nume: "Radu M.", text: "Cât costă un detartraj?", ora: "21:12" },
  { sursa: "Formular de pe site", nume: CLIENT.nume, text: "Bună! Aveți loc joi, după ora 17, pentru o consultație?", ora: "21:47", nou: true },
] as const;

export const CONVERSATIE = {
  intrebare: "Bună! Aveți loc joi, după ora 17, pentru o consultație?",
  raspuns: "Bună ziua, Mihai! Joi avem liber la 17:30 și la 18:15. Pe care să o păstrăm?",
  trimis: "Trimis singur, la 21:48",
  alegere: "17:30, mulțumesc!",
} as const;

export const CALENDAR = [
  { ora: "16:00", cine: "Radu M.", ce: "detartraj" },
  { ora: "17:30", cine: CLIENT.nume, ce: "consultație", nou: true },
  { ora: "19:00", cine: "Ioana P.", ce: "tratament" },
] as const;

export const CRM = [
  { nume: "Ioana P.", sursa: "WhatsApp", stare: "Pacient" },
  { nume: "Radu M.", sursa: "Instagram", stare: "Programat" },
  { nume: CLIENT.nume, sursa: "Formular site", stare: "Nou", devine: "Programat" },
] as const;

export const RECENZIE = {
  mesaj: "Mulțumim că ați venit la noi, Mihai! Ne lăsați o recenzie pe Google? Durează 30 de secunde.",
  text: "Fără durere și fără așteptare. Recomand.",
} as const;

/* ---------- bucata 2: „Ce primești” (grila) și „Automatizările” (filele) ---------- */

export const CE_PRIMESTI = {
  titlu: "Ce primești,",
  cheie: "nu doar un site.",
  surse: ["Formular de pe site", "WhatsApp", "Instagram", "Telefon"],
  modificare: {
    cerere: "Poți schimba programul de sâmbătă în 9–14?",
    facut: ["Programul schimbat pe site", "Verificat pe telefon", "Ți-am trimis link-ul să te uiți"],
  },
  domeniu: [
    { cheie: "Domeniu", valoare: "clinica-ta.ro" },
    { cheie: "Proprietar", valoare: "tu", bifa: true },
    { cheie: "Conturile", valoare: "pe numele tău", bifa: true },
    { cheie: "Dacă pleci", valoare: "le iei cu tine", bifa: true },
  ],
} as const;

export const AUTOMATIZARI = [
  {
    id: "whatsapp",
    titlu: "WhatsApp: răspunde în câteva secunde",
    text: "Întrebările despre program, prețuri și locuri libere primesc răspuns imediat, și seara târziu.",
  },
  {
    id: "reamintire",
    titlu: "Reamintirea: pacientul confirmă dintr-un clic",
    text: "Cu o zi înainte pleacă reamintirea. Dacă nu poate veni, alege altă oră, iar locul se eliberează.",
  },
  {
    id: "notificari",
    titlu: "Notificări: afli pe loc de fiecare cerere",
    text: "Cererile din site, din reclame și de pe WhatsApp ajung la tine pe telefon, cu tot ce trebuie știut.",
  },
  {
    id: "asistent",
    titlu: "Asistentul de pe site: răspunde când tu nu poți",
    text: "Știe serviciile, prețurile de pornire și programul. Ce nu știe, îți trimite ție.",
  },
] as const;

export type IdAutomatizare = (typeof AUTOMATIZARI)[number]["id"];

/** cât stă o filă înainte să treacă singură la următoarea */
export const DURATA_FILA = 3800;

/* ---------- secțiunea „Site-uri” ---------- */

export const SITEURI = {
  titlu: "Un site făcut întâi pentru telefon,",
  cheie: "de acolo te caută clienții.",
  text: "Scriem noi textele, facem designul și îl punem pe domeniul tău. Prima pagină o vezi înainte să plătești.",
  fapte: ["De la 450 €", "Gata în 2–3 săptămâni", "Textele scrise de noi"],
} as const;

/** Site-ul clinicii din simulări (date fictive). */
export const CLINICA = {
  nume: "Clinica dentară",
  meniu: ["Servicii", "Echipa", "Contact"],
  titlu: "Tratamente explicate pe înțeles, fără grabă.",
  text: "Consultație, detartraj, albire și implanturi. Luni–vineri 9–19, sâmbătă 9–14.",
  servicii: [
    { nume: "Consultație", ce: "Vă spunem ce e de făcut și cât costă." },
    { nume: "Detartraj", ce: "Curățare completă, în 45 de minute." },
    { nume: "Albire", ce: "În cabinet sau acasă, cu gutiere." },
  ],
  recenzie: { text: "Mi-au explicat tot înainte să înceapă. Recomand.", cine: "Ana M." },
  adresa: "Str. Exemplului 12",
} as const;

/** Notițele de lângă telefonul care se derulează singur. */
export const NOTITE_SITE = [
  { id: "sus", titlu: "Butonul de programare, la un deget distanță", text: "Primul lucru pe care îl vede clientul: ce faci și cum te prinde." },
  { id: "servicii", titlu: "Serviciile, spuse pe înțeles", text: "Scriem noi textele, fără cuvinte de reclamă." },
  { id: "recenzii", titlu: "Recenziile, la vedere", text: "Ce spun pacienții, pus acolo unde se vede." },
  { id: "contact", titlu: "Programul și harta, fără căutat", text: "Un apăsat pentru apel, unul pentru drum." },
] as const;
export const DURATA_NOTITA = 2600;

/* ---------- bucata 3: portofoliul (doar munca noastră; ecranele sunt simulări) ---------- */

export type IdProiect = "crm" | "imobiliare" | "lipsuri" | "carusele" | "concepte";

export const PORTOFOLIU_NOU: {
  id: IdProiect;
  eticheta: string;
  titlu: string;
  text: string;
  bife: string[];
}[] = [
  {
    id: "crm",
    eticheta: "Proiect propriu · CRM",
    titlu: "CRM pentru echipe de vânzări",
    text: "Cererile, apelurile, programările și reclamele Meta, într-un singur loc. L-am făcut întâi pentru noi, apoi l-am dus până unde poate lucra o echipă întreagă.",
    bife: ["Fiecare cerere vine cu sursa și stadiul ei", "Programările intră în Google Calendar", "Pagina „Azi”: pe cine suni și ce urmează"],
  },
  {
    id: "imobiliare",
    eticheta: "Automatizare n8n · imobiliare",
    titlu: "Lead-uri pentru o agenție imobiliară",
    text: "Fiecare cerere primește un scor de la AI. Agentul află pe loc, iar clientul primește proprietăți potrivite, fără să le caute nimeni de mână.",
    bife: ["Scor de la AI pentru fiecare cerere", "Agentul află pe Telegram, în aceeași clipă", "Clientul primește 3 proprietăți, apoi follow-up"],
  },
  {
    id: "lipsuri",
    eticheta: "Automatizare n8n · clinici",
    titlu: "Pacienții care n-au venit",
    text: "Seara, clinica vede cine a lipsit de la programare. Pacientul e rugat frumos să aleagă altă oră, fără ca recepția să mai sune pe nimeni.",
    bife: ["Pornește singură în fiecare seară, la 21:00", "SMS de reprogramare pentru cine a lipsit", "Raportul zilei, pe Telegram"],
  },
  {
    id: "carusele",
    eticheta: "Automatizare n8n · conținut",
    titlu: "Carusele de Instagram, din știri",
    text: "Dimineața citește noutățile din AI, alege subiectul și scrie caruselul în română. Rămâne doar să-l verifici și să-l postezi.",
    bife: ["Alege singură știrea zilei", "Scrie textul și face slide-urile", "Totul ajunge în Drive, cu previzualizare pe Telegram"],
  },
  {
    id: "concepte",
    eticheta: "Concepte",
    titlu: "Site-uri-concept pentru firme mici",
    text: "Cum ar putea arăta site-ul unei clinici, al unei frizerii sau al unui salon de tatuaje. Sunt concepte făcute de noi, nu site-uri de clienți.",
    bife: ["Clinică: prima vizită explicată pas cu pas", "Frizerie: prețuri la vedere și programare", "Tatuaje: lucrările expuse ca tablouri"],
  },
];

export const CONCEPTE = [
  { nume: "Clinică stomatologică", poza: "/portofoliu/cabinet.webp", link: "/concepte/clinica" },
  { nume: "Frizerie", poza: "/portofoliu/frizerie.webp", link: "/concepte/frizerie" },
  { nume: "Salon de tatuaje", poza: "/portofoliu/tatuaje.webp", link: "/concepte/tatuaje" },
] as const;

/* ---------- bucata 3: „Cum lucrăm” ---------- */

export const INTREBARI = [
  ["Cât costă un site?", "Pot să-l modific singur?", "Cum apar pe Google?", "Cine răspunde la mesaje seara?", "Pot primi programări online?"],
  ["Domeniul rămâne al meu?", "Cât durează până e gata?", "Trebuie să plătesc lunar?", "Arată bine pe telefon?", "Cum cer recenzii fără să insist?"],
  ["Se leagă de calendarul meu?", "Ce fac cu clienții care nu vin?", "Am deja site. Îl puteți repara?", "Merge cu WhatsApp Business?", "Cât timp îmi ia mie?"],
] as const;

export const DURATA_PAS = 4200;

// „Cine suntem” (2026-12-17): fără poză deocamdată (hotărârea lui Andrei). Secțiunea vorbește ca echipa,
// iar despre Andrei doar ce e adevărat: Mecatronica la Politehnica din București, site-uri și proiecte
// încă din facultate, contul @buildwithac.ai. Fără oameni, ani sau cifre inventate.
export const CINE_SUNTEM = {
  titlu1: "Știm cum e să le faci pe toate singur.",
  titlu2: "De aceea ne ocupăm noi de",
  cheie: "partea tehnică.",
  intro: "Tu te ocupi de clienți și de afacere. Noi facem site-ul și automatizările, de la prima discuție până după lansare, și vorbești direct cu cei care le construiesc.",
  fondator: {
    nume: "Andrei Ciocănaru",
    rol: "Fondator buildwithac",
    citat: "Făceam site-uri încă din facultate. Acum le facem pentru firme.",
    text: [
      "Andrei a terminat Mecatronica la Politehnica din București. Încă din facultate făcea site-uri și proiecte pe cont propriu, iar după absolvire a rămas în domeniu. Așa a pornit buildwithac.",
      "Pe @buildwithac.ai arată gratuit cum folosește AI-ul în munca de zi cu zi. Aceleași unelte ajung și în proiectele pentru clienți.",
    ],
  },
  drum: [
    { nume: "Facultatea", text: "Mecatronica, la Politehnica din București." },
    { nume: "Primele proiecte", text: "Site-uri și proiecte făcute încă din anii de facultate." },
    { nume: "@buildwithac.ai", text: "Tutoriale gratuite despre AI, pe TikTok și Instagram." },
    { nume: "buildwithac", text: "Site-uri și automatizări pentru firme mici. Aici suntem acum." },
  ],
} as const;
