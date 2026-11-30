import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { CHEIE_ACORD, VERSIUNE_ACORD } from "../lib/acord";

/** Testele vechi pornesc cu bannerul de cookie-uri închis („Refuz”), ca să nu acopere butoanele pe care le apasă.
 *  Data se ia la fiecare rulare, deci acordul nu expiră. `tests/e2e/cookie.spec.ts` pornește fără el. */
export default function acordDat() {
  const valoare = JSON.stringify({ versiune: VERSIUNE_ACORD, data: new Date().toISOString(), statistici: false });
  const origins = [3000, 3001, 3002].map((port) => ({
    origin: `http://localhost:${port}`,
    localStorage: [{ name: CHEIE_ACORD, value: valoare }],
  }));
  writeFileSync(join(__dirname, ".acord.json"), JSON.stringify({ cookies: [], origins }));
}
