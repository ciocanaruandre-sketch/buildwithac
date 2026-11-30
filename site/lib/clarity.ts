/** Microsoft Clarity: se încarcă doar după „Accept” (vezi BannerCookie). */
type Clarity = ((...a: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    clarity?: Clarity;
  }
}

// nu pe previzualizările Vercel: vizitele de verificare nu intră în statistici
const GAZDE = new Set(["buildwithac.ro", "www.buildwithac.ro", "localhost"]);

export function clarityPeGazda(gazda: string): boolean {
  return GAZDE.has(gazda);
}

const SCRIPT = (id: string) => `https://www.clarity.ms/tag/${id}`;

/** Clarity e încărcat în pagina asta (chiar dacă alegerea n-a putut fi salvată, de ex. localStorage blocat). */
export function clarityPornit(): boolean {
  return document.querySelector('script[src^="https://www.clarity.ms/tag/"]') !== null;
}

/** Fragmentul oficial Clarity (coada + scriptul), plus semnalul de acord v2. O singură dată pe pagină. */
export function pornesteClarity(id: string): void {
  const src = SCRIPT(id);
  if (document.querySelector(`script[src="${src}"]`)) return;
  window.clarity =
    window.clarity ||
    function () {
      // `arguments`, ca în fragmentul oficial: Clarity citește coada în forma asta
      // eslint-disable-next-line prefer-rest-params
      ((window.clarity as Clarity).q ||= []).push(arguments);
    };
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
}

/** Retragerea acordului: Clarity își șterge cookie-urile, le ștergem și noi, apoi pagina se reîncarcă fără script. */
export function opresteClarity(): void {
  window.clarity?.("consent", false);
  const gazda = location.hostname;
  for (const nume of ["_clck", "_clsk"]) {
    for (const domeniu of ["", `; domain=.${gazda}`, `; domain=.${gazda.replace(/^www\./, "")}`]) {
      document.cookie = `${nume}=; path=/; max-age=0${domeniu}`;
    }
  }
  location.reload();
}
