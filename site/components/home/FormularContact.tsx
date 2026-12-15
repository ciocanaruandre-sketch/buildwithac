"use client";

import Link from "next/link";
import { SERVICII_CONTACT, type CampContact } from "@/lib/contact";
import { SITE } from "@/lib/config";
import { useFormularContact } from "./useFormularContact";
import "./formular-contact.css";

const GRESELI: Record<CampContact, string> = {
  nume: "Scrie-mi cum te cheamă.",
  telefon: "Numărul nu pare complet. Verifică-l o dată.",
  serviciu: "Alege ce te interesează.",
  descriere: "Descrierea e prea lungă.",
};
const CAMPURI = Object.keys(GRESELI) as CampContact[];

/** Cardul din secțiunea „Vrei să colaborăm?”. Cardurile de servicii aleg pastila prin evenimentul „contact:serviciu”. */
export function FormularContact() {
  const { serviciu, alege, greseli, curata, stare, hidratat, leaga, mesajOk, trimite: trimiteCerere, campAria: camp } = useFormularContact();
  const trimite = (e: React.FormEvent<HTMLFormElement>) => trimiteCerere(e, CAMPURI);
  const greseala = (c: CampContact) =>
    greseli.includes(c) ? <p className="greseala" id={`contact-greseala-${c}`}>{GRESELI[c]}</p> : null;

  return (
    <div className={`fcard${stare === "ok" ? " sent" : ""}`} role="group" aria-labelledby="colab-titlu">
      {stare === "ok" ? (
        <div className="ok" role="status" tabIndex={-1} ref={mesajOk}>
          <div className="big">Am primit.{" "}<span className="serif gtxt">Mersi!</span></div>
          <div className="hand">te contactez în 24–48h</div>
        </div>
      ) : (
        <>
          <form onSubmit={trimite} noValidate>
            <div className="fgrid">
              <div className="fld">
                <label htmlFor="contact-nume">Numele tău</label>
                <input id="contact-nume" name="nume" placeholder="ex. Maria Popescu" autoComplete="name" maxLength={80}
                  ref={leaga("nume")} onInput={() => curata("nume")} {...camp("nume")} />
                {greseala("nume")}
              </div>
              <div className="fld">
                <label htmlFor="contact-telefon">Telefon</label>
                <input id="contact-telefon" name="telefon" type="tel" inputMode="tel" placeholder="07xx xxx xxx" autoComplete="tel"
                  ref={leaga("telefon")} onInput={() => curata("telefon")} {...camp("telefon")} />
                {greseala("telefon")}
              </div>
              <div className="fld full">
                <span className="lb" id="contact-serviciu">Serviciu dorit</span>
                <div className="chips" role="group" aria-labelledby="contact-serviciu" {...camp("serviciu")}>
                  {SERVICII_CONTACT.map((s, i) => (
                    <button key={s.cheie} type="button" className="chip" aria-pressed={serviciu === s.cheie}
                      ref={i === 0 ? leaga("serviciu") : undefined}
                      onClick={() => alege(s.cheie)}>
                      {s.eticheta}
                    </button>
                  ))}
                </div>
                {greseala("serviciu")}
              </div>
              <div className="fld full">
                <label htmlFor="contact-descriere">Descriere <span className="opt">(opțional)</span></label>
                <textarea id="contact-descriere" name="descriere" maxLength={1000}
                  placeholder={serviciu === "altceva" ? "Spune-mi ce ai în minte." : "Ce firmă ai și ce ți-ar plăcea să rezolvi."}
                  ref={leaga("descriere")} onInput={() => curata("descriere")} {...camp("descriere")} />
                {greseala("descriere")}
              </div>
            </div>
            {/* câmp-capcană pentru roboți: ascuns pentru oameni și pentru cititoarele de ecran */}
            <input className="capcana" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="frow">
              <p className="legal">
                Folosesc numele și telefonul doar ca să te contactez despre cererea ta. Detalii în <Link href="/confidentialitate">politica de confidențialitate</Link>.
              </p>
              <button className="btn" type="submit" disabled={!hidratat || stare === "trimite"}>{stare === "trimite" ? "Se trimite…" : "Vreau analiza gratuită"}</button>
            </div>
            <p className="mesaj" role="status" aria-live="polite">
              {stare === "esec" && <>Acum nu merge trimiterea. Încearcă puțin mai târziu sau <a href={SITE.instagram.url} target="_blank" rel="noopener">scrie-mi pe Instagram</a>.</>}
            </p>
          </form>
        </>
      )}
    </div>
  );
}
