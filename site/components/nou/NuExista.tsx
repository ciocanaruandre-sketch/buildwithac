import "./nou.css";
import "./nu-exista.css";
import { Antet } from "./Antet";
import { Semn } from "./Logo";
import { Subsol } from "./Subsol";

const UNDE = [
  { href: "/nou#servicii", nume: "Serviciile și prețurile", ce: "ce facem și de la cât pornește" },
  { href: "/nou#portofoliu", nume: "Portofoliul", ce: "ce am construit până acum" },
  { href: "/nou/ghiduri", nume: "Ghidurile", ce: "cât costă, cât durează și ce îți trebuie" },
  { href: "/nou#formular", nume: "Analiza gratuită", ce: "ne spui ce te încurcă și te sunăm noi" },
];

/** Pagina 404 a site-ului nou: cele două cârlige ale logo-ului s-au desprins; la atingere se prind la loc. */
export function NuExista() {
  return (
    <div className="n-pagina">
      <Antet formular="/nou#formular" />
      <main className="ne n-w">
        <a className="ne-semn" href="/nou" aria-label="Înapoi la prima pagină"><Semn className="ne-svg" /></a>
        <div className="ne-text">
          <h1>Pagina asta <span className="n-gri">nu există.</span></h1>
          <p className="n-lead">Link-ul e vechi sau s-a strecurat o greșeală în adresă. De aici poți continua:</p>
          <ul className="ne-lista">
            {UNDE.map((u) => (
              <li key={u.href}><a href={u.href}><b>{u.nume}</b><span>{u.ce}</span></a></li>
            ))}
          </ul>
          <a className="n-btn n-btn-primar" href="/nou">Înapoi la prima pagină</a>
        </div>
      </main>
      <Subsol />
    </div>
  );
}
