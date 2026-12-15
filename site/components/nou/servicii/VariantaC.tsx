import type { ReactNode } from "react";
import { AlteServicii, Cap, Cere, Cifre, Intrebari, Lucrari, MaiSimplu, NuIntra, Primesti } from "./Bucati";
import type { PaginaServiciu } from "./tipuri";

/** C „Pașii”: pagina urmează drumul de la apel la predare; fiecare bucată stă lângă pasul ei. */
export function VariantaC({ p }: { p: PaginaServiciu }) {
  const proba = p.intrebari.find((x) => x.q.startsWith("Pot vedea"));
  // ce se vede lângă fiecare pas, în ordinea pașilor
  const langa: { et: string; continut: ReactNode }[] = [
    { et: "Pe scurt", continut: <><Cifre p={p} /><MaiSimplu p={p} /></> },
    { et: "Cum poate arăta (concepte)", continut: <Lucrari titlu={false} /> },
    { et: "Fără risc", continut: proba && <blockquote className="sv-c-citat"><p className="sv-c-q">{proba.q}</p><p>{proba.a}</p></blockquote> },
    { et: "Ce NU intră", continut: <NuIntra p={p} titlu={false} /> },
    { et: "Ce primești la predare", continut: <Primesti p={p} titlu={false} /> },
  ];
  return (
    <div className="sv sv-c" data-varianta="c">
      <div className="n-w">
        <Cap p={p}><div className="n-ctas"><Cere /></div></Cap>
        <p className="sv-c-intro">Cinci pași, de la primul apel până la site-ul live. <em>Nu plătești nimic până nu vezi prima pagină.</em></p>
        <ol className="sv-linie">
          {p.pasi.map((x, i) => (
            <li key={x.nume}>
              <div className="sv-c-pas">
                <span className="sv-c-nr" aria-hidden="true">{i + 1}</span>
                <h2>{x.nume}</h2>
                <span className="sv-termen">{x.termen}</span>
                <p>{x.text}</p>
              </div>
              <div className="sv-c-langa">
                <p className="sv-c-et">{langa[i]?.et}</p>
                {langa[i]?.continut}
              </div>
            </li>
          ))}
        </ol>
        <Intrebari p={p} />
        <AlteServicii p={p} />
      </div>
    </div>
  );
}
