import { SITE } from "@/lib/config";

// Textul paginii de confidențialitate, într-un singur loc: îl folosesc pagina de acum (/confidentialitate)
// și cea în stilul nou (/nou/confidentialitate). Datele firmei și e-mailul stau în lib/config.ts.
export const ACTUALIZAT = "18 decembrie 2026";

/** Fraza de după „Pe scurt”, cu literă mică la început. */
export const REZUMAT = "site-ul nu are conturi și nici plăți. Pe site strâng date personale doar în trei cazuri: adresa ta de e-mail, dacă te abonezi la newsletter, numele și telefonul tău, dacă îmi lași o cerere în formularul de contact, și date despre cum folosești site-ul, doar dacă accepți cookie-urile. Dacă lucrăm împreună, îți trimit separat un formular despre afacerea ta. Mai jos scrie și ce fac cu răspunsurile de acolo. În afara site-ului, sun firme la numărul pe care l-au publicat pe Google Maps. Tot mai jos scrie ce păstrez despre ele.";

export const TITLURI = [
  { id: "cine", titlu: "Cine strânge datele" },
  { id: "ce-date", titlu: "Ce date și de ce" },
  { id: "temei", titlu: "Pe ce temei" },
  { id: "cine-vede", titlu: "Cine mai vede datele" },
  { id: "cat-timp", titlu: "Cât timp le păstrez" },
  { id: "browser", titlu: "Ce se salvează în browserul tău" },
  { id: "cookie-uri", titlu: "Cookie-uri" },
  { id: "linkuri", titlu: "Link-uri spre alte site-uri" },
  { id: "drepturi", titlu: "Drepturile tale" },
  { id: "varsta", titlu: "Vârsta" },
  { id: "schimbari", titlu: "Schimbări" },
] as const;

function T({ id }: { id: (typeof TITLURI)[number]["id"] }) {
  return <h2 id={id}>{TITLURI.find((t) => t.id === id)!.titlu}</h2>;
}

export function TextConfidentialitate() {
  const { firma, emailContact } = SITE;
  return (
    <>
      <T id="cine" />
      <p>Operatorul datelor este {firma.denumire}, CUI {firma.cui}, numărul de la Registrul Comerțului {firma.regCom}, cu sediul în {firma.sediu}. Pentru orice întrebare despre datele tale îmi scrii la <a href={`mailto:${emailContact}`}>{emailContact}</a>.</p>

      <T id="ce-date" />
      <ul>
        <li><b>Adresa de e-mail</b>, când te abonezi. O folosesc doar ca să-ți trimit e-mailuri despre ghidurile noi, gratuite sau plătite, și noutăți din AI. Nu promit un ritm și nu o vând nimănui.</li>
        <li><b>Cererile din formularul de contact</b> de pe pagina principală: numele, telefonul, serviciul ales și descrierea, dacă scrii una. Dacă ai venit dintr-o reclamă sau dintr-o postare, se salvează și din care. Le folosesc doar ca să te sun despre cererea ta. Cererea ajunge în două locuri: în căsuța mea de e-mail și în CRM, adică aplicația în care țin evidența cererilor. Acolo notez și când am vorbit și ce am stabilit. În CRM intru doar eu, cu cont și parolă.</li>
        <li><b>Răspunsurile din formularele pentru clienți</b>, dacă lucrăm împreună la un CRM, un site sau o automatizare. Formularul e făcut în Tally și îți trimit link-ul după ce ne-am înțeles. Acolo îmi scrii numele tău și al afacerii, e-mailul, telefonul, ce face afacerea ta și de ce ai nevoie. Poți încărca și fișiere: logo, poze, exemple. Le folosesc doar ca să-ți fac proiectul și să vorbim despre el. Nu pune acolo parole sau date ale clienților tăi.</li>
        <li><b>Firmele pe care le sun eu</b>, dacă nu mi-ai scris tu întâi: numele firmei, telefonul, adresa, categoria și nota de pe Google Maps, toate luate din fișa publică a firmei de pe Google Maps. Dacă firma ta e PFA sau întreprindere individuală, numărul poate fi al tău, deci e o dată personală. Le folosesc doar ca să te sun și să-ți propun un site. La primul apel îți spun cine sunt, de unde am numărul și unde găsești pagina asta. Dacă îmi spui „nu”, nu te mai sun. Le țin în CRM, cu ce am vorbit.</li>
        <li><b>Fișa proiectului</b>, dacă lucrăm împreună. În CRM țin evidența proiectului: ce am stabilit, ce e de făcut, ce ți-am livrat, link-urile și fișierele pe care mi le trimiți (logo, poze, texte) și ce conturi folosește proiectul. La conturi notez doar serviciul și numele contului, niciodată parole.</li>
        <li><b>Date tehnice de vizită</b>: firma care găzduiește site-ul (Vercel) păstrează pentru scurt timp jurnalele tehnice ale serverului, de exemplu adresa IP, ca să livreze paginile și să le protejeze de abuzuri.</li>
        <li><b>Statistici de trafic</b>: folosesc Vercel Web Analytics, care numără vizitele fără cookie-uri și fără să te identifice.</li>
        <li><b>Cum folosești site-ul</b>, doar dacă apeși „Accept” la cookie-uri: unde apeși, cât derulezi și pe ce pagini ajungi, prin Microsoft Clarity. Detaliile sunt mai jos, la <a href="#cookie-uri">Cookie-uri</a>.</li>
      </ul>

      <T id="temei" />
      <p>Pentru newsletter, temeiul este consimțământul tău (art. 6 alin. (1) lit. a din GDPR). Îl dai când te abonezi și confirmi abonarea din e-mailul pe care îl primești. Îl poți retrage oricând, din link-ul de dezabonare din orice e-mail sau scriindu-mi. Pentru formularul de contact și formularele de clienți, temeiul este contractul dintre noi și pașii pe care îi facem la cererea ta înainte de el (art. 6 alin. (1) lit. b): fără numărul tău nu te pot suna, iar fără răspunsuri nu pot face proiectul. Pentru datele tehnice, temeiul este interesul legitim de a ține site-ul funcțional și sigur (art. 6 alin. (1) lit. f). Pentru Clarity, temeiul este consimțământul tău (art. 6 alin. (1) lit. a din GDPR și art. 4 alin. (5) din Legea 506/2004): îl dai cu „Accept” și îl retragi oricând din „Setări cookie-uri”.</p>
      <p>Pentru firmele pe care le sun eu, temeiul este interesul meu legitim de a-mi prezenta serviciile firmelor care și-au publicat numărul ca să fie sunate de clienți (art. 6 alin. (1) lit. f din GDPR). Iau doar datele din fișa publică a firmei, sun doar om la om, fără apeluri automate, și mă opresc la primul „nu”. Te poți opune oricând (art. 21 din GDPR): îmi spui la telefon sau îmi scrii, iar eu nu te mai sun. Numărul pe lista „Nu mai sunați” (mai jos, la cât timp păstrez datele) îl țin pe același temei: fără el n-aș avea cum să-ți respect cererea.</p>

      <T id="cine-vede" />
      <ul>
        <li><b>Kit</b> (ConvertKit, SUA), serviciul prin care trimit newsletterul. Acolo stă lista abonaților.</li>
        <li><b>Vercel</b> (SUA), care găzduiește site-ul și CRM-ul.</li>
        <li><b>Supabase</b> (SUA), unde stă baza de date a CRM-ului, cu cererile din formularul de contact, firmele pe care le sun, lista „Nu mai sunați” și fișele proiectelor, inclusiv fișierele. Datele sunt pe servere din UE, în Irlanda.</li>
        <li><b>Tally</b> (Belgia), unde stau formularele pentru clienți și răspunsurile. Datele rămân pe servere din UE.</li>
        <li><b>SendGrid</b> (SUA), prin care Tally îmi trimite pe e-mail o copie a fiecărui formular completat.</li>
        <li><b>Google</b> (Gmail), unde primesc e-mailurile de la Tally, deci și copia răspunsurilor.</li>
        <li><b>Resend</b> (SUA), prin care site-ul și CRM-ul îmi trimit pe e-mail cererile din formularul de contact și copia de siguranță a CRM-ului. Păstrează o copie a e-mailului 30 de zile, apoi o șterge.</li>
        <li><b>Apple</b> (iCloud Mail), unde e căsuța {emailContact}, în care primesc cererile din formularul de contact și copia de siguranță a CRM-ului.</li>
        <li><b>Microsoft</b> (SUA), prin Clarity, doar dacă accepți cookie-urile.</li>
      </ul>
      <p>Kit, Vercel, Supabase, Tally, SendGrid și Resend prelucrează datele doar la instrucțiunile mele. Microsoft e altfel: pentru Clarity, el și cu mine suntem operatori independenți, iar Microsoft poate folosi datele și în scopurile lui, inclusiv pentru reclame (Microsoft Advertising). Ce face cu ele scrie în <a href="https://www.microsoft.com/ro-ro/privacy/privacystatement" target="_blank" rel="noopener">declarația de confidențialitate Microsoft</a>. Pentru firmele din SUA, transferul se face pe baza mecanismelor permise de GDPR: cadrul UE-SUA privind protecția datelor sau clauze contractuale standard.</p>

      <T id="cat-timp" />
      <p>Adresa de e-mail rămâne în lista de abonați până te dezabonezi sau îmi ceri să o șterg. Dacă nu confirmi abonarea, adresa nu primește e-mailuri. Dacă nu confirmi abonarea în 30 de zile, îți șterg adresa: o dată pe lună scot din listă adresele neconfirmate mai vechi de 30 de zile.</p>
      <p>Răspunsurile din formularele pentru clienți le păstrez cât lucrăm împreună și încă un an după ultimul proiect, ca să te pot ajuta cu modificări. Dacă nu ajungem să lucrăm împreună, le șterg după 90 de zile. Le șterg de mână, din Tally și din e-mail, o dată pe lună.</p>
      <p>Fișa proiectului din CRM o păstrez cât lucrăm împreună și încă un an după ultimul proiect. Când trece anul, CRM-ul îmi amintește, iar eu o șterg. Fișierele se șterg odată cu ea. Copia de siguranță de luni nu conține fișierele.</p>
      <p>Cererile din formularul de contact le păstrez un an de la ultima ta cerere, dacă nu ajungem să lucrăm împreună: dacă revii, nu o luăm de la zero. După un an îți scot numele, telefonul, e-mailul și tot ce mi-ai scris; rămâne doar un istoric fără nume (când a venit cererea și cât de departe am ajuns), pentru statisticile mele. Dacă ajungem să lucrăm împreună, se aplică regula de mai sus. Te sun doar despre cererea ta, nu pentru reclame. Dacă îmi spui că nu mai vrei, îți șterg cererea pe loc, cu tot cu istoric. Din CRM se scot singure, în fiecare noapte. Din e-mail le șterg de mână, o dată pe lună.</p>
      <p>Firmele pe care le sun eu rămân în CRM un an de la ultimul apel, dacă nu ajungem să lucrăm împreună. După un an le scot numele, telefonul și notițele, la fel ca la cererile de mai sus. Dacă îmi spui „nu mă mai sunați”, numărul tău intră pe lista „Nu mai sunați”. Pe listă păstrez doar numărul, fără nume și fără altceva, ca să nu te mai sun eu sau cineva care lucrează cu mine, nici după ce restul datelor s-a șters. Numărul iese de pe listă doar dacă îmi scrii tu din formularul de contact, sau dacă îmi ceri să-l scot.</p>
      <p>În fiecare luni primesc pe e-mail o copie de siguranță a CRM-ului, ca să nu pierd datele dacă se strică ceva. Copiile vechi le șterg tot o dată pe lună, deci o cerere ștearsă din CRM mai poate rămâne într-o copie cel mult două luni.</p>

      <T id="browser" />
      <p>Când bifezi pașii unui ghid, bifele se salvează doar în browserul tău (localStorage), ca să le găsești data viitoare. Nu ajung la mine și nu sunt folosite pentru altceva. Le ștergi din setările browserului. Dacă ai venit pe site dintr-o reclamă sau dintr-o postare, browserul ține minte din care, până închizi fila (sessionStorage). Ajunge la mine doar dacă trimiți formularul de contact. Tot în browser (localStorage) țin minte și ce ai ales la cookie-uri, ca să nu te întreb la fiecare pagină.</p>

      <T id="cookie-uri" />
      <p>Dacă apeși „Accept” în bannerul de jos, pe site se încarcă Microsoft Clarity. Clarity îmi arată cum e folosit site-ul: unde apeși, cât derulezi, pe ce pagini ajungi și de pe ce fel de dispozitiv. Face și înregistrări ale vizitei, în care văd cum se mișcă pagina pe ecranul tău. În înregistrări, textul de pe pagină și ce scrii în câmpuri apar ascunse. Le folosesc ca să văd ce nu merge și să fac site-ul mai ușor de folosit.</p>
      <p>Clarity pune în browserul tău două cookie-uri: <code>_clck</code>, care te recunoaște la vizita următoare (un an), și <code>_clsk</code>, care leagă paginile aceleiași vizite (o zi). Microsoft poate pune și cookie-uri proprii (<code>MUID</code>, <code>CLID</code>, <code>ANONCHK</code>, <code>MR</code>, <code>SM</code>). Dacă apeși „Refuz”, Clarity nu se încarcă deloc și nu se pune niciun cookie.</p>
      <p>Alegerea ta o țin minte 6 luni, apoi te întreb din nou. O schimbi oricând din „Setări cookie-uri”, jos pe orice pagină. Dacă retragi acordul, șterg <code>_clck</code> și <code>_clsk</code>; pe cele ale Microsoft le ștergi din setările browserului.</p>

      <T id="linkuri" />
      <p>Link-urile spre Instagram, TikTok sau alte unelte duc pe site-urile lor, care au propriile reguli de confidențialitate.</p>

      <T id="drepturi" />
      <p>Ai dreptul să afli ce date am despre tine, să le corectezi, să le ștergi, să restrângi sau să te opui prelucrării și să le primești într-un format portabil. Îmi scrii la <a href={`mailto:${emailContact}`}>{emailContact}</a> și îți răspund în cel mult o lună.</p>
      <p>Dacă crezi că datele tale nu sunt prelucrate corect, poți face plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), <a href="https://www.dataprotection.ro" target="_blank" rel="noopener">dataprotection.ro</a>.</p>

      <T id="varsta" />
      <p>Newsletterul e pentru persoane de cel puțin 16 ani.</p>

      <T id="schimbari" />
      <p>Dacă schimb ceva important aici, actualizez data de sus. Dacă schimbarea te privește direct, ca abonat sau client, îți scriu.</p>
    </>
  );
}
