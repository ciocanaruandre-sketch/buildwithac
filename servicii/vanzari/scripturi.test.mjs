import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { imparteEtape } from "./etape.mjs";

const DOSAR = join(dirname(fileURLToPath(import.meta.url)), "scripturi");
const citeste = (fisier) => readFileSync(join(DOSAR, fisier), "utf8");

/** Etapele fiecărui script, exact în ordinea din spec. */
const ETAPE = {
  "apel-cald.md": ["00 Înainte de apel", "01 Deschiderea", "02 Situația", "03 Ziua lui", "04 Problema", "05 Ce a încercat", "06 Viitorul", "07 Rezumatul și prețul", "08 Programarea", "09 După apel"],
  "apel-rece.md": ["00 Înainte de apel", "01 Deschiderea", "02 Câteva întrebări", "03 Rezumatul și prețul", "04 Programarea", "05 Situațiile speciale", "06 După apel"],
  "fisa-pregatire.md": ["De unde iau datele", "Fișa de copiat", "Observația"],
  "apel-analiza.md": ["00 Înainte de apel", "01 Unde rămăseserăm", "02 Cum lucrează azi", "03 Cifrele lui", "04 Ce aș face eu", "05 Ce primește oricum", "06 Prețul", "07 Pasul următor", "08 După apel"],
  "apel-inchidere.md": ["00 Înainte de apel", "01 Deschiderea", "02 Întrebările lui", "03 Decizia", "04 După „da”", "05 După „nu”"],
  "obiectii.md": ["„N-am timp acum”", "„Trimiteți-mi pe mail”", "„Am un nepot care face site-uri”", "„E scump”", "„Mă mai gândesc”", "„Clienții mei vor să vorbească cu un om”", "„Ce clienți ați mai avut?”"],
};
const FISIERE = Object.keys(ETAPE);

for (const fisier of FISIERE) {
  test(`${fisier}: etapele`, () => {
    const { titlu, etape } = imparteEtape(citeste(fisier));
    assert.ok(titlu, "lipsește # titlul");
    assert.deepEqual(etape.map((e) => `${e.cod} ${e.titlu}`.trim()), ETAPE[fisier]);
  });
}

test("fără sedilă", () => {
  for (const f of FISIERE) assert.doesNotMatch(citeste(f), /[şţŞŢ]/, f);
});

test("fără linia lungă", () => {
  for (const f of FISIERE) assert.doesNotMatch(citeste(f), /—/, f);
});

test("fără echipă sau manipulare", () => {
  const interzise = /colegul meu|closer|echipa noastră|Vocaroo|nu (te|vă) interesează să faceți? bani|cum (te|vă) face asta să (te|vă) simți/i;
  for (const f of FISIERE) assert.doesNotMatch(citeste(f), interzise, f);
});

test("prețurile la apelurile scurte", () => {
  for (const f of ["apel-cald.md", "apel-rece.md"]) {
    assert.match(citeste(f), /200 €/, f);
    assert.match(citeste(f), /400 €/, f);
  }
});

test("ramura cu modelul de site", () => assert.match(citeste("apel-rece.md"), /de încercat/));

test("fiecare etapă numerotată are scopul", () => {
  for (const f of FISIERE)
    for (const e of imparteEtape(citeste(f)).etape.filter((e) => e.cod))
      assert.ok(e.corp.startsWith("*Scop:"), `${f} ${e.cod} ${e.titlu}`);
});

test("costurile separate în analiză", () => {
  const text = citeste("apel-analiza.md");
  for (const s of ["14,52 €", "20 €", "24 €", "API", "[mentenanța: suma de hotărât]"]) assert.ok(text.includes(s), s);
});

test("fără clienți inventați", () => assert.match(citeste("obiectii.md"), /Sunteți printre primii/));

test("README-ul are drumul și legea", () => {
  const readme = readFileSync(join(DOSAR, "..", "README.md"), "utf8");
  assert.match(readme, /^## Drumul$/m);
  assert.match(readme, /^## Ce spune legea$/m);
});
