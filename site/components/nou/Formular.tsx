"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useFormularContact } from "@/components/home/useFormularContact";
import { SITE } from "@/lib/config";
import { SERVICII_CONTACT, verificaCerere, type CampContact } from "@/lib/contact";
import { DE_COMPLETAT } from "./date";
import { useVarianta } from "./Variante";

// Formularul „analiză gratuită” de pe /nou. Logica e cea de pe homepage (useFormularContact): aceeași trimitere spre CRM.
// Variantele: a = în cardul vișiniu; b = cardul împărțit (text în stânga, formular alb în dreapta); c = pe pași.

const GRESELI: Record<CampContact, string> = {
  nume: "Scrie-ne cum te cheamă.",
  telefon: "Numărul nu pare complet. Verifică-l o dată.",
  serviciu: "Alege ce te interesează.",
  descriere: "Descrierea e prea lungă.",
};
const CAMPURI = Object.keys(GRESELI) as CampContact[];
const PROMISIUNI = ["Știi prețul înainte să începem", "Vorbești direct cu cine lucrează", "Te sunăm în 24–48 de ore"];
/** Varianta C: pe ce pas stă fiecare câmp. */
const PAS: Record<CampContact, number> = { serviciu: 0, nume: 1, telefon: 1, descriere: 2 };
const PASI = ["Ce te interesează", "Cum te găsim", "Ce ai vrea să rezolvi"];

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

export function Formular() {
  const v = useVarianta("form");
  const { serviciu, alege, greseli, arata, curata, stare, hidratat, leaga, mesajOk, trimite: trimiteCerere, campAria } = useFormularContact();
  const [pasAles, setPas] = useState(0);
  // o greșeală venită de la server pe un pas de dinainte te duce înapoi la el
  const pas = greseli.length ? Math.min(pasAles, PAS[greseli[0]]) : pasAles;

  const greseala = (c: CampContact) =>
    greseli.includes(c) ? <p className="fo-greseala" id={`nou-greseala-${c}`}>{GRESELI[c]}</p> : null;
  const aria = (c: CampContact) => campAria(c, "nou");
  const pePasi = v === "c";
  /** Varianta C: Enter/„Go” de pe tastatura telefonului trece la pasul următor, ca butonul „Continuă”. */
  const trimite = (e: FormEvent<HTMLFormElement>) => {
    if (!pePasi || pas === 2) return trimiteCerere(e, CAMPURI);
    e.preventDefault();
    continua(e.currentTarget);
  };
  // la un pas nou, cursorul trece în primul câmp al lui (altfel focusul cade pe pagină, odată cu butonul „Continuă”)
  useEffect(() => {
    if (pePasi && pas > 0) document.getElementById(pas === 1 ? "nou-nume" : "nou-descriere")?.focus();
  }, [pePasi, pas]);

  /** Varianta C: „Continuă” trece mai departe doar dacă pasul e completat. */
  function continua(form: HTMLFormElement) {
    const d = new FormData(form);
    const verificat = verificaCerere({ nume: d.get("nume"), telefon: d.get("telefon"), serviciu, descriere: "" });
    const aici = "greseli" in verificat ? verificat.greseli.filter((c) => PAS[c] === pas) : [];
    if (aici.length) return arata(aici);
    setPas(pas + 1);
  }

  const vizibil = (n: number) => !pePasi || pas === n;

  const campServiciu = (
    <div className="fo-camp" hidden={!vizibil(0)}>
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
  );

  const campuriContact = (
    <div className="fo-doua" hidden={!vizibil(1)}>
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
  );

  const campDescriere = (
    <div className="fo-camp" hidden={!vizibil(2)}>
      <label className="fo-et" htmlFor="nou-descriere">Descriere <span>(opțional)</span></label>
      <textarea id="nou-descriere" name="descriere" maxLength={1000} rows={3}
        placeholder={serviciu === "altceva" ? "Spune-ne ce ai în minte." : "Ce firmă ai și ce ți-ar plăcea să rezolvi."}
        ref={leaga("descriere")} onInput={() => curata("descriere")} {...aria("descriere")} />
      {greseala("descriere")}
    </div>
  );

  const formular =
    stare === "ok" ? (
      <div className="fo-ok" role="status" tabIndex={-1} ref={mesajOk}>
        <p className="fo-ok-mare">Am primit. <em>Mersi!</em></p>
        <p>Te sunăm în 24–48 de ore, la numărul lăsat.</p>
      </div>
    ) : (
      <form className="fo-form" onSubmit={trimite} noValidate>
        {pePasi && (
          <div className="fo-pasi" aria-hidden="true">
            {PASI.map((p, i) => <span key={p} className={i <= pas ? "gata" : undefined}><i />{p}</span>)}
          </div>
        )}
        {pePasi && <p className="fo-pas-nr" aria-live="polite">Pasul {pas + 1} din 3 · {PASI[pas]}</p>}
        {campServiciu}
        {campuriContact}
        {campDescriere}
        {/* câmp-capcană pentru roboți: ascuns pentru oameni și pentru cititoarele de ecran */}
        <input className="fo-capcana" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="fo-jos">
          {pePasi && pas > 0 && <button type="button" className="fo-inapoi" onClick={() => setPas(pas - 1)}>Înapoi</button>}
          {pePasi && pas < 2 ? (
            <button key="continua" type="submit" className="n-btn fo-trimite">Continuă <Sageata /></button>
          ) : (
            // cheie proprie: altfel React refolosește butonul „Continuă”, care devine submit în timpul clicului și trimite formularul
            <button key="trimite" type="submit" className="n-btn fo-trimite" disabled={!hidratat || stare === "trimite"}>
              {stare === "trimite" ? "Se trimite…" : <>Vreau analiza gratuită <Sageata /></>}
            </button>
          )}
        </div>
        <p className="fo-legal">
          Folosim numele și telefonul doar ca să te contactăm despre cererea ta. Detalii în <Link href="/confidentialitate">politica de confidențialitate</Link>.
        </p>
        <p className="fo-mesaj" role="status" aria-live="polite">
          {stare === "esec" && <>Acum nu merge trimiterea. Încearcă puțin mai târziu sau <a href={SITE.instagram.url} target="_blank" rel="noopener">scrie-ne pe Instagram</a>.</>}
        </p>
      </form>
    );

  return (
    <div className={`fo fo-${v}`} id="formular" data-varianta={v} data-hidratat={hidratat || undefined}>
      <div className="fo-text">
        <h2 className="n-cap"><span>Nu știi de unde să începi?</span> <em>Întreabă-ne.</em></h2>
        <p className="fo-intro">
          Începem cu o analiză gratuită. Ne spui ce faci și ce te încurcă. Îți spunem dacă un site sau o automatizare are sens pentru tine, sau dacă îți ajunge ceva mai simplu.
        </p>
        <ul className="fo-prom">{PROMISIUNI.map((p) => <li key={p}><Bifa />{p}</li>)}</ul>
        <a className="fo-wa" href={DE_COMPLETAT.whatsapp}><i aria-hidden="true" />Sau scrie-ne pe WhatsApp</a>
      </div>
      <div className="fo-card">{formular}</div>
    </div>
  );
}
