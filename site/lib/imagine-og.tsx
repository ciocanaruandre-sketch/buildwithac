import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { MARIME_OG } from "./imagine";

const CARLIG = "M3 8a5 5 0 0 1 5-5h11v7.5h-8.5V29H8a5 5 0 0 1-5-5Z";

/**
 * Imaginea care apare când cineva trimite un link: titlul pe fundalul site-ului, cu semnul N4.
 * Fontul: Inter din public/fonts, convertit într-un singur ttf static (assets/og/inter-og.ttf, greutatea 650, cu ă, ș, ț lipite din latin-ext),
 * pentru că generatorul nu citește woff2 și nu ia literele din al doilea font. La fel Instrument Serif italic, pentru cuvintele-cheie.
 * `promisiune`: rândul de sub titlu, ca pe prima pagină (gri, apoi cuvintele-cheie în vișiniu).
 */
export async function imagineOg(eticheta: string, titlu: string, promisiune?: { text: string; cheie: string }) {
  const [font, serif] = await Promise.all(["inter-og.ttf", "instrument-serif-italic-og.ttf"].map((f) => readFile(path.join(process.cwd(), "assets", "og", f))));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f1efea", color: "#0b0908", fontFamily: "Inter" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, letterSpacing: -1 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path fill="#8f1729" d={CARLIG} />
            <path fill="#b0243a" d={CARLIG} transform="rotate(180 16 16)" />
            <rect fill="#d9566b" x="13" y="13" width="6" height="6" rx="1.4" />
          </svg>
          buildwithac
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 26, color: "#8a1426", textTransform: "uppercase", letterSpacing: 3 }}>{eticheta}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -3, maxWidth: 1000 }}>{titlu}</div>
          {promisiune && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, fontSize: 68, lineHeight: 1.05, letterSpacing: -3, color: "#8c867d" }}>
              {promisiune.text}
              <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 76, letterSpacing: -1, color: "#a01c32" }}>{promisiune.cheie}</span>
            </div>
          )}
        </div>
      </div>
    ),
    { ...MARIME_OG, fonts: [{ name: "Inter", data: font, weight: 600 }, { name: "Instrument Serif", data: serif, weight: 400, style: "italic" }] },
  );
}
