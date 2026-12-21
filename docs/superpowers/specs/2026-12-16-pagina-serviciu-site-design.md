# Pagina de serviciu „Site de prezentare” (site-ul nou, B3)

Aprobat de Andrei pe 2026-12-16 (planul cu 3 variante + prețurile noi).

## De ce
Fiecare serviciu primește pagina lui (hotărât pe 2026-12-14, după SimplifyWeb). Omul care a dat clic pe „Site de prezentare” din lista de prețuri vrea să afle tot: ce primește, ce nu, cât durează, cât costă. Apoi completează formularul cu serviciul deja ales. „Site de prezentare” e prima pagină de serviciu și modelul pentru celelalte 5.

## Prețurile (schimbate de Andrei pe 2026-12-16)
- Site de prezentare: **de la 450 €** (era 400 €), ca să se deosebească de landing page (300 €).
- Mentenanță: **de la 40 € pe lună** (era 30 €).

## Structura (hotărâtă pe 2026-12-14)
titlu + o frază + „de la 450 €” + buton → pe scurt (preț, termen, ce primești) → ce primești → ce NU intră → pașii, cu termene → „când îți ajunge ceva mai simplu” (recomandare onestă: landing page-ul) → lucrări (doar ale noastre; conceptele marcate „Concept”) → întrebări frecvente → alte servicii → formularul, cu „Site” deja ales.

Conținutul vine doar din decizii (`docs/2026-12-14-simplifyweb-oferta-si-demo.md`, „Hotărât”, pe ramura `receptioner-vocal`): până la 5 pagini; prima pagină înainte de plată; textele scrise de noi; întâi pentru telefon; apel și WhatsApp pe fiecare pagină; domeniul pe numele clientului; formular de contact; Google Analytics + bannerul de cookie-uri; înscrierea în Google; 2–3 săptămâni de la primirea materialelor; 2 runde de modificări; 30 de zile de reparații gratuite; apoi mentenanța opțională. Nu intră: pagini peste 5, funcții noi după aprobare, schimbarea designului aprobat, ședințe foto, reclame plătite. Fără cifre, clienți sau recenzii inventate. Textele se reiau toate la final (hotărârea lui Andrei, 2026-12-16).

## Variantele (comutator jos-stânga, `?v=a|b|c`)
- **A „Documentul”:** o coloană; pe desktop un card lipit în dreapta cu prețul și butonul; pe telefon o bară jos cu „de la 450 €” + buton.
- **B „Oferta”:** sus, 4 cifre ca într-o ofertă (450 €, 2–3 săptămâni, 5 pagini, 30 de zile); „Ce primești” și „Ce NU intră” față în față.
- **C „Pașii”:** pagina urmează pașii (apel → prima pagină → o încerci → ajustăm → predăm) și fiecare bucată stă lângă pasul ei.

Andrei alege, apoi variantele pierzătoare și comutatorul se șterg.

## Constrângeri
- Ruta ascunsă `/nou/servicii/site-de-prezentare`, `noindex`, pe ramura `site-nou`. Stilul B3 din `components/nou/nou.css`, aceeași bară de sus și același subsol.
- Întâi la ~390px; fără alunecare în lateral (regula de la `.n-pagina`).
- Formularul e componenta `Formular` existentă; serviciul se alege cu evenimentul `contact:serviciu` („site”).
- Pe homepage-ul nou, rândul „Site de prezentare” duce la pagină; celelalte rânduri rămân spre formular până au pagina lor.
- Datele paginii stau într-un fișier separat, ca celelalte 5 pagini să refolosească aceleași componente.

## Lăsat constructorului
Așezarea exactă în fiecare variantă, animațiile (simple, la scroll), iconițele, ce lucrări intră din portofoliu (cele de site + conceptele).

## Abordările luate în calcul
Una singură, cu 3 aspecte: structura era deja hotărâtă, iar Andrei alege mereu dintre variante puse una lângă alta în browser.
