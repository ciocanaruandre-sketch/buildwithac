import type { Metadata } from "next";
import "@/components/nou/nou.css";
import "@/components/nou/ghiduri/ghiduri.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { Logo } from "@/components/nou/Logo";
import { Lista } from "@/components/nou/ghiduri/Lista";
import { ghiduriFirme, peCategorii } from "@/lib/ghiduri";

// Lista ghidurilor pentru firme, în lucru (designul din 2026-12-17). Ascunsă: fără indexare, până la mutarea finală pe /ghiduri.
export const metadata: Metadata = {
  title: "Ghiduri · buildwithac (ciornă)",
  description: "Ghiduri despre site-uri, automatizări și asistenți AI: cât costă, cât durează și ce îți trebuie.",
  robots: { index: false, follow: false },
};

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PaginaGhiduriNoua() {
  const grupe = peCategorii(ghiduriFirme()).map((g) => ({
    categorie: g.categorie,
    ghiduri: g.ghiduri.map(({ slug, titlu, descriere, minute }) => ({ slug, titlu, descriere, minute })),
  }));
  return (
    <div className="n-pagina">
      <Antet />
      <main>
        <section className="n-w gl-sus">
          <p className="n-eticheta"><b>Ghiduri</b> gratuite, actualizate</p>
          <h1>Cât costă, cât durează <span className="n-gri">și ce îți trebuie, <em>spus pe față.</em></span></h1>
          <p className="n-lead">Răspunsurile la întrebările pe care ni le pun patronii înainte de un site sau de o automatizare. Fiecare ghid pornește cu răspunsul scurt și are data la care l-am verificat.</p>
        </section>

        <section className="n-w gl-corp">
          <Lista grupe={grupe} />
          <a className="gl-punte" href="/nou#servicii">
            <span>
              <b>Vrei să facem noi asta pentru tine?</b>
              <span>Site-uri, automatizări și asistenți AI, cu prețul spus de la început.</span>
            </span>
            <span className="gl-punte-l">Vezi serviciile <Sageata /></span>
          </a>
        </section>

        <section className="n-sectiune n-final" id="final">
          <div className="n-w"><Formular /></div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><Logo mare /><span>© 2026 buildwithac</span><span>Ciornă: ghidurile</span></div></footer>
    </div>
  );
}
