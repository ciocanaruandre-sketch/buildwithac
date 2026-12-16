"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useFormularContact } from "@/components/home/useFormularContact";
import { SITE } from "@/lib/config";
import { SERVICII_CONTACT, type CampContact, type CheieServiciu } from "@/lib/contact";
import { DE_COMPLETAT } from "./date";

// Formularul „analiză gratuită” de pe /nou (varianta B, aleasă de Andrei pe 2026-12-16): cardul împărțit,
// textul pe vișiniu în stânga, formularul pe alb în dreapta; pe telefon, unul sub altul.
// Logica e cea de pe homepage (useFormularContact): aceeași trimitere spre CRM.

const GRESELI: Record<CampContact, string> = {
  nume: "Scrie-ne cum te cheamă.",
  telefon: "Numărul nu pare complet. Verifică-l o dată.",
  serviciu: "Alege ce te interesează.",
  descriere: "Descrierea e prea lungă.",
};
const CAMPURI = Object.keys(GRESELI) as CampContact[];
// alese de Andrei pe 2026-12-16; „demo” ca la SimplifyWeb (ideea, nu textul), „o zi lucrătoare” ca la promisiunile de sus
const DEMO = "Demo gratuit, înainte să plătești ceva";
const PROMISIUNI = ["Știi prețul înainte să începem", DEMO, "Te sunăm într-o zi lucrătoare"];

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bifa() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Formular({ serviciu: implicit, ghid }: { serviciu?: CheieServiciu; ghid?: string } = {}) {
  const { serviciu, alege, greseli, curata, stare, hidratat, leaga, mesajOk, trimite: trimiteCerere, campAria } = useFormularContact(implicit, ghid);
  const trimite = (e: FormEvent<HTMLFormElement>) => trimiteCerere(e, CAMPURI);
  const aria = (c: CampContact) => campAria(c, "nou");
  const greseala = (c: CampContact) =>
    greseli.includes(c) ? <p className="fo-greseala" id={`nou-greseala-${c}`}>{GRESELI[c]}</p> : null;

  return (
    <div className="fo" id="formular" data-hidratat={hidratat || undefined}>
      <div className="fo-text">
        <h2 className="n-cap"><span>Nu știi de unde să începi?</span> <em>Întreabă-ne.</em></h2>
        <p className="fo-intro">
          Începem cu o analiză gratuită. Ne spui ce faci și ce te încurcă. Îți spunem dacă un site sau o automatizare are sens pentru tine, sau dacă îți ajunge ceva mai simplu.
        </p>
        {/* demo-ul e doar la site-uri (Andrei, 2026-12-17): dispare când e aleasă altă pastilă */}
        <ul className="fo-prom">{PROMISIUNI.filter((p) => p !== DEMO || !serviciu || serviciu === "site").map((p) => <li key={p}><Bifa />{p}</li>)}</ul>
        <a className="fo-wa" href={DE_COMPLETAT.whatsapp}><i aria-hidden="true" />Sau scrie-ne pe WhatsApp</a>
      </div>
      <div className="fo-card">
        {stare === "ok" ? (
          <div className="fo-ok" role="status" tabIndex={-1} ref={mesajOk}>
            <p className="fo-ok-mare">Am primit. <em>Mersi!</em></p>
            <p>Te sunăm într-o zi lucrătoare, la numărul lăsat.</p>
          </div>
        ) : (
          <form className="fo-form" onSubmit={trimite} noValidate>
            <div className="fo-camp">
              <span className="fo-et" id="nou-serviciu">Ce te interesează</span>
              <div className="fo-pastile" role="group" aria-labelledby="nou-serviciu" {...aria("serviciu")}>
                {SERVICII_CONTACT.map((s, i) => (
                  <button key={s.cheie} type="button" className="fo-pastila" aria-pressed={serviciu === s.cheie}
                    ref={i === 0 ? leaga("serviciu") : undefined} onClick={() => alege(s.cheie)}>
                    {s.eticheta}
                  </button>
                ))}
              </div>
              {greseala("serviciu")}
            </div>
            <div className="fo-doua">
              <div className="fo-camp">
                <label className="fo-et" htmlFor="nou-nume">Numele tău</label>
                <input id="nou-nume" name="nume" placeholder="ex. Maria Popescu" autoComplete="name" maxLength={80}
                  ref={leaga("nume")} onInput={() => curata("nume")} {...aria("nume")} />
                {greseala("nume")}
              </div>
              <div className="fo-camp">
                <label className="fo-et" htmlFor="nou-telefon">Telefon</label>
                <input id="nou-telefon" name="telefon" type="tel" inputMode="tel" placeholder="07xx xxx xxx" autoComplete="tel"
                  ref={leaga("telefon")} onInput={() => curata("telefon")} {...aria("telefon")} />
                {greseala("telefon")}
              </div>
            </div>
            <div className="fo-camp">
              <label className="fo-et" htmlFor="nou-descriere">Descriere <span>(opțional)</span></label>
              <textarea id="nou-descriere" name="descriere" maxLength={1000} rows={3}
                placeholder={serviciu === "altceva" ? "Spune-ne ce ai în minte." : "Ce firmă ai și ce ți-ar plăcea să rezolvi."}
                ref={leaga("descriere")} onInput={() => curata("descriere")} {...aria("descriere")} />
              {greseala("descriere")}
            </div>
            {/* câmp-capcană pentru roboți: ascuns pentru oameni și pentru cititoarele de ecran */}
            <input className="fo-capcana" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="n-btn fo-trimite" disabled={!hidratat || stare === "trimite"}>
              {stare === "trimite" ? "Se trimite…" : <>Vreau analiza gratuită <Sageata /></>}
            </button>
            <p className="fo-legal">
              Folosim numele și telefonul doar ca să te contactăm despre cererea ta. Detalii în <Link href="/confidentialitate">politica de confidențialitate</Link>.
            </p>
            <p className="fo-mesaj" role="status" aria-live="polite">
              {/* Instagram până avem numărul de WhatsApp (DE_COMPLETAT.whatsapp duce deocamdată tot aici) */}
              {stare === "esec" && <>Acum nu merge trimiterea. Încearcă puțin mai târziu sau <a href={SITE.instagram.url} target="_blank" rel="noopener">scrie-ne pe Instagram</a>.</>}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
