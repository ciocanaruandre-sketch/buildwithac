# Note: Mesaj automat pe WhatsApp Business

Ramura: `ghid/mesaj-automat-whatsapp-business` (din `site-nou`). Serviciul: `automatizari`. Categoria: Automatizări.
**Stadiu:** cercetarea gata (2026-12-18); structura e la Andrei, textul nu e scris.

## Ce caută oamenii (2026-12-18)
- mesaj automat / mesaj de absență / mesaj de întâmpinare pe WhatsApp Business; răspuns automat; chatbot pe WhatsApp
- Rezultatele: aproape doar platforme străine care își vând abonamentul (respond.io, Wati, Brevo), fără ghid în română. **Nelămurit:** numele butoanelor în română, de ce „nu pleacă” mesajul și unde se oprește aplicația gratuită.

## Verificat azi, paginile WhatsApp în română
- **Aplicația e gratuită**, separată de WhatsApp Messenger; același număr nu merge în ambele deodată, dar se poate muta. https://faq.whatsapp.com/641572844337957/?locale=ro_RO
- **Mesaj de întâmpinare:** „Instrumente” → „Mesaj de întâmpinare” → „Trimite mesaj de întâmpinare” → „Destinatari”. Pleacă la primul mesaj al omului sau după 14 zile fără mesaje. Nu pleacă fără internet pe telefon. https://faq.whatsapp.com/501866148528310/?locale=ro_RO
- **Mesaj de absență:** în aplicație, „Instrumente” → „Mesaj offline” → „Trimite mesaj offline” → „Programează” (Întotdeauna / Program personalizat / În afara programului de lucru, ultima doar cu programul setat în profil) → „Destinatari” (Toți / Oricine nu face parte din contacte / Toți, cu excepția… / Doar…). Doar cu internet pe telefon. https://faq.whatsapp.com/2565868990219715/?locale=ro_RO
- Android are la final „Salvează”; pe iPhone pagina nu îl menționează.
- **Răspunsuri rapide:** „Instrumente” → „Răspunsuri rapide”, maximum 50, se cheamă cu „/”; le trimite omul, nu pleacă singure. https://faq.whatsapp.com/1791149784551042/?locale=ro_RO
- **Agentul AI de la Meta** (Meta Business Agent): „Instrumente” → „Agent AI”. Doar în câteva țări și pentru anumite firme, nu în toate limbile (România: NECONFIRMAT). Oprește mesajele de întâmpinare; poate opri și absența, listele de difuzare. Răspunsurile pot fi inexacte. https://faq.whatsapp.com/291930066973116/?locale=ro_RO
- „Evenimente automate” (etichetarea automată) oprește și ea mesajele de întâmpinare și de absență. https://faq.whatsapp.com/1492919362154215/?locale=ro_RO

## Platforma WhatsApp Business (pentru automatizări), verificat pe developers.facebook.com
- **Din 1 octombrie 2026**, răspunsurile (service) se plătesc pe mesaj; primele 1.000 pe lună, pe număr, sunt gratuite. https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ (pagina de marketing whatsappbusiness.com încă zice „gratuit”: e veche)
- Răspuns liber doar în 24 de ore de la ultimul mesaj al omului; după aceea, doar șabloane aprobate, plătite.
- Același număr poate merge în aplicație și în platformă; mesajele de întâmpinare/absență rămân, listele de difuzare se opresc. https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/
- Tariful exact pentru România: NEVERIFICAT (în fișierele de tarife). În ghid, fără sumă.

## Atenție la promisiuni
- Modelele noastre de automatizări merg pe e-mail; WhatsApp ca și canal e „mai târziu” (docs/superpowers/specs/2026-11-23-automatizari-modele-design.md), iar asistentul pe WhatsApp nu e construit. Ghidul nu scrie că îl avem gata.

## De făcut la scriere
- șterge `site/content/ghiduri/exemplu-firme-whatsapp`
- `servicii/automatizari/README.md`: rândul WhatsApp din tabelul de costuri are regula din iulie 2026; între timp s-a schimbat din nou, la 1 octombrie.
