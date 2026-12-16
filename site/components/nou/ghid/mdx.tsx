import type { ComponentProps, ReactNode } from "react";
import type { GhidFirme } from "@/lib/ghiduri";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { Calcul } from "@/components/nou/Calcul";

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Cardul unui serviciu, cu prețul „de la” luat din pagina lui (nu scris în ghid). */
export function CardServiciu({ serviciu, mic = false }: { serviciu: string; mic?: boolean }) {
  const p = PAGINI_SERVICII.find((x) => x.slug === serviciu);
  if (!p) return null;
  return (
    <a className={`gp-serviciu${mic ? " gp-serviciu-mic" : ""}`} href={`/nou/servicii/${p.slug}`}>
      <span className="gp-serviciu-et">Serviciul nostru</span>
      <span className="gp-serviciu-nume">{p.nume}</span>
      <span className="gp-serviciu-pret">{p.pret}</span>
      {!mic && <span className="gp-serviciu-fraza">{p.fraza}</span>}
      <span className="gp-serviciu-l">Vezi ce intră <Sageata /></span>
    </a>
  );
}

/**
 * Componentele din care se scrie un ghid pentru firme (vezi verificaGhidFirme).
 * Id-urile titlurilor ## vin din g.cuprins, în ordine, ca să fie aceleași cu cele din cuprins (și la titluri repetate).
 */
export function componenteMdx(g: GhidFirme) {
  let i = 0;
  return {
    h2: ({ children }: { children?: ReactNode }) => {
      const t = g.cuprins[i++];
      return <h2 id={t?.id}>{children}</h2>;
    },
    table: (p: ComponentProps<"table">) => (
      <div className="gp-tabel" tabIndex={0} role="region" aria-label="Tabel">
        <table {...p} />
      </div>
    ),
    Atentie: ({ children }: { children?: ReactNode }) => (
      <aside className="gp-atentie"><b>Atenție</b><div>{children}</div></aside>
    ),
    Pret: ({ serviciu }: { serviciu: string }) => <CardServiciu serviciu={serviciu} />,
    Calculator: () => <div className="gp-calculator"><Calcul /></div>,
    Pasi: ({ children }: { children?: ReactNode }) => <div className="gp-pasi">{children}</div>,
  };
}
