/** Acordul pentru cookie-uri, ținut în browser (localStorage). Azi o singură categorie: statistici (Clarity). */
export type Acord = { versiune: number; data: string; statistici: boolean };

export const CHEIE_ACORD = "buildwithac:acord";
/** Se mărește când se schimbă categoriile (de ex. vine Meta Pixel): toată lumea e întrebată din nou. */
export const VERSIUNE_ACORD = 1;
export const VALABIL_ZILE = 182;
/** Evenimentul de pe `window` care redeschide bannerul („Setări cookie-uri” din subsol). */
export const EVENIMENT_SETARI = "buildwithac:setari-cookie";

const ZI = 86_400_000;

export function citesteAcord(acum: Date = new Date()): Acord | null {
  try {
    const a: unknown = JSON.parse(localStorage.getItem(CHEIE_ACORD) ?? "null");
    if (!a || typeof a !== "object") return null;
    const { versiune, data, statistici } = a as Record<string, unknown>;
    if (versiune !== VERSIUNE_ACORD || typeof statistici !== "boolean" || typeof data !== "string") return null;
    const cand = Date.parse(data);
    if (Number.isNaN(cand) || +acum - cand > VALABIL_ZILE * ZI) return null;
    return { versiune, data, statistici };
  } catch {
    return null;
  }
}

export function scrieAcord(statistici: boolean, acum: Date = new Date()): Acord {
  const acord: Acord = { versiune: VERSIUNE_ACORD, data: acum.toISOString(), statistici };
  try {
    localStorage.setItem(CHEIE_ACORD, JSON.stringify(acord));
  } catch {
    // navigare privată: alegerea ține doar până la reîncărcare
  }
  return acord;
}
