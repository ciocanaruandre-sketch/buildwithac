import { CINE_SUNTEM as C } from "./date";

/**
 * „Cine suntem” (varianta A „Scrisoarea”, aleasă pe 2026-12-17): în stânga textul echipei,
 * în dreapta cardul fondatorului, semnat de mână. Fără poză (hotărârea lui Andrei).
 */
export function CineSuntem() {
  const f = C.fondator;
  return (
    <section className="n-sectiune cs-sectiune" id="cine-suntem">
      <div className="n-w cs-grila">
        <div className="cs-cap">
          <p className="c-pastila"><i />Cine suntem</p>
          <h2 className="n-cap">
            <span>{C.titlu1}</span> <span className="n-gri">{C.titlu2} <em>{C.cheie}</em></span>
          </h2>
          <p className="cs-intro">{C.intro}</p>
        </div>
        <article className="cs-card">
          <p className="n-grupa-nume">Fondatorul</p>
          {f.text.map((t) => <p key={t}>{t}</p>)}
          <p className="cs-semn" aria-hidden="true">Andrei</p>
          <p className="cs-nume"><b>{f.nume}</b> <span>{f.rol}</span></p>
        </article>
      </div>
    </section>
  );
}
