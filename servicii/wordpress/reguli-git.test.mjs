import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RADACINA = execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: dirname(fileURLToPath(import.meta.url)) }).toString().trim();

// git check-ignore: cod 0 = ignorat, cod 1 = intră în git
const ignorat = (cale) => {
  try { execFileSync("git", ["check-ignore", "-q", "--no-index", cale], { cwd: RADACINA }); return true; } catch { return false; }
};

test("din wordpress/ ale unui client intră în git doar măsurătorile și planul", () => {
  for (const doc of ["masuratori.md", "plan.md"]) {
    assert.equal(ignorat(`clienti/x/wordpress/${doc}`), false, doc);
  }
  for (const altceva of [".chei.env", ".chei.env.txt", "copii/2026-12-10/baza.sql", "copii/site.zip", "export.json", "note.txt"]) {
    assert.equal(ignorat(`clienti/x/wordpress/${altceva}`), true, altceva);
  }
});
