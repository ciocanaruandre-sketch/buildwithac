import { AlteServicii, Cap, Cere, Cifre, DeHotarat, Intrebari, Lucrari, MaiSimplu, NuIntra, Pasi, Primesti, Separat, Simulare } from "./Bucati";
import { BaraPret } from "./BaraPret";
import { Calcul } from "../Calcul";
import type { PaginaServiciu } from "./tipuri";

/**
 * Pagina unui serviciu (varianta A „Documentul”, aleasă de Andrei pe 2026-12-16): o coloană care se citește de sus în jos;
 * pe ecran lat, cardul cu prețul stă lipit în dreapta; pe telefon, bara de jos cu prețul.
 */
export function PaginaDeServiciu({ p }: { p: PaginaServiciu }) {
  return (
    <div className="sv sv-a">
      <div className="n-w sv-a-grila">
        <div className="sv-a-text">
          <Cap p={p}><div className="n-ctas"><Cere /></div></Cap>
          <DeHotarat p={p} />
          <Cifre p={p} className="sv-a-scurt" />
          <Primesti p={p} />
          <NuIntra p={p} />
          <Separat p={p} />
          <Pasi p={p} />
          <MaiSimplu p={p} />
          <Lucrari p={p} />
          <Simulare p={p} />
          <Intrebari p={p} />
          <AlteServicii p={p} />
        </div>
        <aside className="sv-a-card" aria-label="Pe scurt">
          <p className="sv-a-card-et">{p.nume}</p>
          <p className="sv-a-card-pret">{p.pret}</p>
          <Cifre p={p} />
          <Cere />
          <p className="sv-a-card-nota">Prețul exact e în oferta scrisă și nu mai crește.</p>
        </aside>
      </div>
      {p.calculator && <Calcul />}
      <BaraPret nume={p.nume} pret={p.pret} />
    </div>
  );
}
