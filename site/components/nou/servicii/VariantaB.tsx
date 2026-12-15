import { AlteServicii, Cap, Cere, Cifre, Intrebari, Lucrari, MaiSimplu, NuIntra, Pasi, Primesti, Titlu } from "./Bucati";
import type { PaginaServiciu } from "./tipuri";

/** B „Oferta”: sus, cele 4 cifre ca rândul de sus al unei oferte; dedesubt, ce primești și ce nu intră, față în față. */
export function VariantaB({ p }: { p: PaginaServiciu }) {
  return (
    <div className="sv sv-b" data-varianta="b">
      <div className="n-w">
        <Cap p={p} />
        <div className="sv-b-foaie">
          <div className="sv-b-antet">
            <span>Oferta, pe scurt</span>
            <span>{p.nume}</span>
          </div>
          <Cifre p={p} />
          <div className="sv-b-jos">
            <p>Prețul exact e în oferta scrisă și nu mai crește.</p>
            <Cere />
          </div>
        </div>
        <div className="sv-bucata">
          <Titlu a="Ce intră și ce nu." b={<>Scris de la început, <em>ca să nu fie surprize.</em></>} />
          <div className="sv-fata">
            <div className="sv-fata-col">
              <p className="sv-fata-et">Intră în preț</p>
              <Primesti p={p} titlu={false} />
            </div>
            <div className="sv-fata-col sv-fata-nu">
              <p className="sv-fata-et">Nu intră (le ofertăm separat)</p>
              <NuIntra p={p} titlu={false} />
            </div>
          </div>
        </div>
        <Pasi p={p} />
        <MaiSimplu p={p} />
        <Lucrari />
        <Intrebari p={p} />
        <AlteServicii p={p} />
      </div>
    </div>
  );
}
