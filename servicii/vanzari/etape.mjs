// Împarte un script de apel în etape și transformă subsetul de markdown folosit în HTML.
// Fără importuri de la Node: modulul rulează și în pagina apel.html, și în teste.

/** Fișierele din `scripturi/`, în ordinea din pagină. */
export const SCRIPTURI = [
  { fisier: "apel-rece.md", nume: "La rece" },
  { fisier: "apel-cald.md", nume: "Cald" },
  { fisier: "apel-analiza.md", nume: "Analiza" },
  { fisier: "apel-inchidere.md", nume: "Închiderea" },
  { fisier: "obiectii.md", nume: "Obiecții" },
  { fisier: "fisa-pregatire.md", nume: "Fișa" },
];

/** `# Titlu`, intro-ul până la primul `##`, apoi etapele (`## 01 Titlu` sau `## Titlu`). */
export function imparteEtape(md) {
  const randuri = md.replace(/\r\n?/g, "\n").split("\n");
  let titlu = "";
  const intro = [];
  const etape = [];
  for (const rand of randuri) {
    const h1 = /^#\s+(.+)$/.exec(rand);
    const h2 = /^##\s+(?:(\d{2})\s+)?(.+)$/.exec(rand);
    if (h2) etape.push({ cod: h2[1] ?? "", titlu: h2[2].trim(), corp: [] });
    else if (h1 && !titlu && !etape.length) titlu = h1[1].trim();
    else (etape.length ? etape[etape.length - 1].corp : intro).push(rand);
  }
  return {
    titlu,
    intro: intro.join("\n").trim(),
    etape: etape.map((e) => ({ ...e, corp: e.corp.join("\n").trim() })),
  };
}

const escapeaza = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(text) {
  return escapeaza(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]/g, "<mark>[$1]</mark>");
}

/** Paragrafe, `###`, liste `- `, citate `> `, **bold**, *italic*, `cod`, [loc de completat]. */
export function mdInHtml(md) {
  const randuri = md.replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  let i = 0;
  while (i < randuri.length) {
    const rand = randuri[i];
    if (!rand.trim()) { i++; continue; }
    if (/^###\s+/.test(rand)) { html.push(`<h3>${inline(rand.replace(/^###\s+/, ""))}</h3>`); i++; continue; }
    if (/^>/.test(rand)) {
      const bloc = [];
      while (i < randuri.length && /^>/.test(randuri[i])) bloc.push(randuri[i++].replace(/^>\s?/, ""));
      html.push(`<blockquote>${mdInHtml(bloc.join("\n"))}</blockquote>`);
      continue;
    }
    if (/^- /.test(rand)) {
      const elemente = [];
      while (i < randuri.length && /^- /.test(randuri[i])) elemente.push(`<li>${inline(randuri[i++].slice(2))}</li>`);
      html.push(`<ul>${elemente.join("")}</ul>`);
      continue;
    }
    const paragraf = [];
    while (i < randuri.length && randuri[i].trim() && !/^(###\s|>|- )/.test(randuri[i])) paragraf.push(randuri[i++].trim());
    html.push(`<p>${inline(paragraf.join(" "))}</p>`);
  }
  return html.join("");
}
