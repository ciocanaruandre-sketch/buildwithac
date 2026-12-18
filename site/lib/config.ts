export const SITE = {
  domeniu: "buildwithac.ro",
  url: "https://buildwithac.ro",
  // CRM-ul (aplicația din crm/): formularul de contact îi trimite și lui lead-ul
  crm: "https://crm.buildwithac.ro",
  emailContact: "contact@buildwithac.ro",
  emailFormular: "formular@buildwithac.ro",
  // numărul personal al lui Andrei, deocamdată (hotărât 2026-12-18); mai târziu, poate unul de WhatsApp Business
  telefon: { afisat: "0774 675 983", numar: "+40774675983", whatsapp: "https://wa.me/40774675983" },
  instagram: { handle: "@buildwithac.ai", url: "https://www.instagram.com/buildwithac.ai/" },
  tiktok: { handle: "@buildwithac.ai", url: "https://www.tiktok.com/@buildwithac.ai" },
  // Microsoft Clarity: se încarcă doar după „Accept” în bannerul de cookie-uri
  clarityId: "zlur3pmapw",
  // datele din certificatul de înregistrare (Andrei, 2026-12-18): apar în subsol și în pagina de confidențialitate
  firma: {
    denumire: "Ciocănaru Andrei Persoană Fizică Autorizată",
    cui: "55794766",
    regCom: "F2026048327004",
    sediu: "București, Sectorul 1, Bulevardul Bucureștii Noi nr. 136, parter, ap. 5",
  },
} as const;
