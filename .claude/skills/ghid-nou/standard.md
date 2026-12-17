# Standardul unui ghid pentru firme

Ținta: un patron caută pe Google ceva de care are nevoie („cât costă un site de prezentare”), ajunge la ghid, primește un **răspuns cinstit** și, dacă i se potrivește, merge spre serviciul nostru sau spre formular. Ghidul nu e reclamă: dacă patronul se poate descurca singur, ghidul îi spune cum.

Designul aprobat: `docs/superpowers/specs/2026-12-17-ghiduri-pentru-firme-design.md`.

## Cine citește
Patroni de cafenele, saloane, clinici, agenții imobiliare și alte firme de servicii. Citesc de pe telefon, între două treburi. Nu știu ce e un domeniu sau o găzduire și nu trebuie să știe: le explici la prima apariție.

## Lungimea
**1.000–1.500 de cuvinte** în text (decizia lui Andrei, 2026-12-17), cam 5–7 minute de citit. Dacă subiectul se termină la 800, te oprești la 800. Nu umpli.

## Cum arată pagina
Pagina pune singură: firimiturile, categoria, titlul, „De echipa buildwithac · actualizat la … · N minute de citit”, **răspunsul scurt** (din `raspuns`), cuprinsul (din titlurile `##`), butonul spre serviciu cu prețul, „Întrebări frecvente”, „Surse”, „Citește mai departe” și formularul. În MDX scrii doar textul dintre cuprins și buton.

## Frontmatter
```yaml
---
tip: firme
titlu: "Cât costă un site de prezentare în 2026"       # fraza căutată pe Google, cu cuvintele omului; anul doar la prețuri (din decembrie, anul care vine)
slug: cat-costa-un-site-de-prezentare                   # = numele dosarului; cuvintele căutate, fără dată, fără diacritice
titluSeo: "Cât costă un site de prezentare (2026)"     # doar dacă titlul are peste 60 de caractere
descriere: "Prețurile reale, ce intră în ele și ce mai plătești în fiecare an."   # sub 160 de caractere; apare în Google și în listă
categorie: Prețuri                                      # Site-uri | Prețuri | Automatizări | Asistent AI | CRM
serviciu: site-de-prezentare                            # site-de-prezentare | landing-page | mentenanta | automatizari | asistent-ai | crm
raspuns: "…"                                            # 2–4 propoziții: răspunsul întreg, pentru cine nu citește mai departe
intrebari:                                              # 3–6; întrebări pe care textul nu le-a lămurit deja
  - q: "Prețul include TVA?"
    a: "…"                                              # 1–3 propoziții
surse:                                                  # fiecare cifră sau regulă luată din afară
  - nume: "ROTLD, prețul unui domeniu .ro"
    link: https://…
inrudite: [de-ce-nu-apare-firma-pe-google]             # opțional; altfel se aleg din aceeași categorie
actualizat: 2026-12-18
publicat: 2026-12-18
---
```
Fără câmpul `exemplu` (e doar pentru ghidurile de test). Timpul de citit se calculează singur.

**`raspuns`** e cea mai importantă bucată: mulți citesc doar atât. Spune răspunsul, nu promite că urmează („În ghidul ăsta afli…” e greșit). Exemplu de formă: „Un site de prezentare costă între X și Y la o firmă din România. În fiecare an mai plătești domeniul (cam Z) și găzduirea. Noi pornim de la prețul de pe pagina serviciului, cu domeniul pe numele firmei tale.”

## Textul
- **Titlurile `##`** sunt întrebările sau frazele pe care oamenii le caută („Ce plătești în fiecare an”, „Când îți ajunge un landing page”). 4–7 titluri. Text simplu: fără link, cod, italic sau etichete (altfel cuprinsul nu le vede). Fără `#`: titlul paginii e în frontmatter. `###` doar unde chiar ajută.
- Fiecare secțiune începe cu răspunsul, apoi explicația. Fără introduceri.
- Primul paragraf, înainte de primul `##`, e opțional: cel mult 2 fraze, cu situația cititorului („Ai cerut trei oferte și ai primit trei prețuri diferite.”).
- **Tabel** (Markdown simplu) când compari 3 sau mai multe lucruri după aceleași criterii. Cel mult 3–4 coloane: pe telefon, un tabel lat se derulează.
- Liste cu buline pentru lucruri de bifat; `<Pasi>` pentru pași în ordine.
- **Cinstit:** spui și când patronul nu are nevoie de noi (mesajul de absență pe WhatsApp se pune gratuit, din aplicație). Spui ce face, cât durează, cât costă. Fără promisiuni pe care nu le putem dovedi.
- **Vocea:** cititorul e „tu”; noi suntem „echipa”, la plural („facem”, „la noi”). Fără oameni inventați, fără clienți, cifre sau recenzii inventate.
- Expresia **„firme mici”** (și „afaceri mici”, „micile firme”) nu apare nicăieri. Scrie „firma ta” sau nișa („o cafenea”, „un salon”).

## Prețurile și cifrele
| Ce | Cum se scrie |
|---|---|
| prețul nostru | **doar** `<Pret serviciu="…" />`: îl ia din paginile de serviciu (`site/components/nou/servicii/`). Niciodată de mână. |
| o cifră din afară (domeniul .ro, un abonament, o regulă Google) | text, cu sursa în `surse`, verificată azi pe site-ul oficial |
| prețurile pieței („între X și Y la o agenție”) | text, marcat ca estimare: „după ofertele pe care le-am văzut”, „cam”, „de obicei”; cu sursă când există una publică |
| ce nu știm sigur | spui de ce nu e sigur („depinde de cât text ai: …”) |

`npm run verifica` avertizează la orice sumă scrisă de mână (`450 €`, `40 lei`): fiecare avertisment e ori o cifră cu sursă (lași), ori prețul nostru (îl muți în `<Pret>`).

## Componentele
Ghidul se scrie **doar** din Markdown (paragrafe, **bold**, liste, tabele, link-uri) și aceste patru. Orice altă etichetă e eroare la verificare.

```mdx
<Pret serviciu="site-de-prezentare" />

<Atentie>Unele oferte pun domeniul pe numele agenției. Dacă pleci de la ei, rămâi fără adresă. Cere în scris ca domeniul să fie al firmei tale.</Atentie>

<Pasi>

1. Deschizi WhatsApp Business și apeși **Unelte de business**.
2. Alegi **Mesaj de absență**.
3. Scrii mesajul și apeși **Salvează**.

</Pasi>

<Calculator />
```
Numele meniurilor din exemple arată doar forma. În ghid scrii numele reale, verificate în pagina oficială de ajutor.


- `<Pret>`: cel mult de 2 ori într-un ghid, acolo unde vorbești de prețul nostru. Butonul de la final îl arată oricum.
- `<Atentie>`: o capcană **reală**, verificată, care costă bani sau clienți. 1–2 pe ghid. Fără `<GresealaMea>` la ghidurile pentru firme.
- `<Pasi>`: rânduri goale înainte și după listă (altfel MDX nu o vede ca listă). Fiecare pas, o singură acțiune; butoanele cu **numele exact de pe ecran**, în limba în care le vede patronul (aplicațiile în română au meniurile în română).
- `<Calculator />`: doar unde ghidul vorbește de clienți pierduți sau de timp pierdut (automatizări, răspunsuri, programări). Nu în ghidurile despre site.
- Fără poze și capturi (deocamdată). Ce se vede pe ecran se descrie în text.

## Link-urile
- Spre serviciul ghidului: îl pune pagina (butonul cu prețul). În text, cel mult un link spre alt serviciu, dacă ajută (`/nou/servicii/mentenanta` până la lansare; la lansare devine `/servicii/…`).
- Spre alte ghiduri: prin `inrudite`; în text, doar dacă trimite chiar la răspuns.
- Spre surse: în `surse`, nu în text. În text, doar link-ul oficial de care cititorul are nevoie ca să facă ceva (pagina de ajutor WhatsApp).

## Tonul
| Regula | Bine | Rău |
|---|---|---|
| „tu”, ca un prieten care a mai trecut prin asta | „Cere oferta în scris.” | „Este recomandat ca beneficiarul să solicite…” |
| fraze scurte, fără introduceri goale | „Domeniul costă cam X pe an. Îl plătești tu.” | „În cele ce urmează vom analiza aspectele legate de…” |
| afirmații sigure; nesigurul, cu motivul lui | „Google nu spune cât durează. De obicei, câteva zile.” | „S-ar putea să dureze o perioadă.” |
| termenul tehnic explicat la prima apariție | „găzduirea, adică serverul pe care stă site-ul” | „găzduirea” (fără explicație) |
| fără exagerări de reclamă | „Răspunde în primul minut, și noaptea.” | „Transformă-ți afacerea și explodează-ți vânzările!” |
| numele exacte de pe ecran | „apasă **Setări → Mesaj de absență**” (numele verificat) | „intră în setări și caută opțiunea” |
| fără semnele textului AI | (lista de mai jos) | |

## Semnele textului făcut cu AI (de evitat)
- linia lungă „—” (pune virgulă, două puncte sau fă două fraze);
- înșiruiri de câte trei, din reflex („rapid, simplu și eficient”);
- „nu doar X, ci și Y”, „nu e vorba de X, ci de Y”;
- deschideri: „Hai să…”, „În lumea de azi…”, „În era digitală…”, „Ai visat vreodată…?”, întrebări retorice la început;
- cuvinte umflate: „revoluționar”, „fără efort”, „magic”, „game-changer”, „esențial”, „puternic”, „robust”, „soluții complete”, „prezență online solidă”;
- încheieri: „Sper că…”, „Mult succes!”, „În concluzie…”, rezumatul a ce tocmai s-a spus;
- emoji; **bold** pe jumătate de frază;
- cacofonii: „că când”, „ca care”, „la la”, „că Claude”;
- englezisme când există cuvântul românesc obișnuit („folosește”, nu „utilizează”; „pagină de start”, nu „homepage”, la prima apariție).

## Verificarea (fără testare cap-coadă)
Claude verifică singur, înainte să-i arate lui Andrei:
- fiecare cifră din afară, pe site-ul oficial, azi; sursa intră în `surse`;
- fiecare link (se deschide, duce unde trebuie);
- numele butoanelor și meniurilor, din paginile oficiale de ajutor (fără conturile lui Andrei);
- că `<Pret>` arată ce trebuie (prețurile se schimbă doar în paginile de serviciu).

Ce nu se poate verifica fără contul lui Andrei sau fără aplicație pe telefon se notează în `continut/ghiduri/<slug>/note.md` și i se spune lui Andrei.
