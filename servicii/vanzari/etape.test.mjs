import { test } from "node:test";
import assert from "node:assert/strict";
import { imparteEtape, mdInHtml, SCRIPTURI } from "./etape.mjs";

test("imparteEtape împarte după ## NN", () => {
  const r = imparteEtape("# Cald\n\nIntro.\n\n## 01 Deschiderea\n\nA\n\n## 02 Situația\n\nB\n");
  assert.equal(r.titlu, "Cald");
  assert.deepEqual(r.etape, [{ cod: "01", titlu: "Deschiderea", corp: "A" }, { cod: "02", titlu: "Situația", corp: "B" }]);
});

test("imparteEtape păstrează intro-ul", () => assert.equal(imparteEtape("# T\n\nIntro scurt.\n\n## 01 X\n\nY").intro, "Intro scurt."));

test("imparteEtape cu CRLF", () => assert.deepEqual(imparteEtape("# T\r\n\r\n## 01 X\r\n\r\nY\r\n").etape, [{ cod: "01", titlu: "X", corp: "Y" }]));

test("imparteEtape fără număr", () => assert.deepEqual(imparteEtape("# O\n\n## „E scump”\n\nZ").etape, [{ cod: "", titlu: "„E scump”", corp: "Z" }]));

test("mdInHtml: citat, listă, bold, loc de completat", () => {
  assert.equal(mdInHtml("> „Bună ziua, [Nume]”"), "<blockquote><p>„Bună ziua, <mark>[Nume]</mark>”</p></blockquote>");
  assert.equal(mdInHtml("- → Da\n- → Nu"), "<ul><li>→ Da</li><li>→ Nu</li></ul>");
  assert.equal(mdInHtml("**Notezi:** suma"), "<p><strong>Notezi:</strong> suma</p>");
  assert.equal(mdInHtml("*Scop: cine ești*"), "<p><em>Scop: cine ești</em></p>");
});

test("mdInHtml escapează HTML", () => assert.equal(mdInHtml("sub <200 € & \"tu\""), "<p>sub &lt;200 € &amp; &quot;tu&quot;</p>"));

test("mdInHtml: două paragrafe", () => assert.equal(mdInHtml("A\n\nB"), "<p>A</p><p>B</p>"));

test("SCRIPTURI are cele șase fișiere, în ordine", () =>
  assert.deepEqual(SCRIPTURI.map((s) => s.fisier), ["apel-rece.md", "apel-cald.md", "apel-analiza.md", "apel-inchidere.md", "obiectii.md", "fisa-pregatire.md"]));
