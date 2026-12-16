import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ghidFirmeDupaSlug, ghiduriFirme, parametriGhiduri } from "@/lib/ghiduri";

// Imaginea care apare când cineva trimite link-ul unui ghid: titlul pe fundalul site-ului nou, cu semnul N4.
// Fontul: Inter din public/fonts, convertit într-un singur ttf static (assets/og/inter-og.ttf, greutatea 650, cu ă, ș, ț lipite din latin-ext),
// pentru că generatorul nu citește woff2 și nu ia literele din al doilea font.
export const alt = "Ghid buildwithac";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return parametriGhiduri(ghiduriFirme());
}

const CARLIG = "M3 8a5 5 0 0 1 5-5h11v7.5h-8.5V29H8a5 5 0 0 1-5-5Z";

export default async function Imagine({ params }: { params: Promise<{ slug: string }> }) {
  const g = ghidFirmeDupaSlug((await params).slug);
  const font = await readFile(path.join(process.cwd(), "assets", "og", "inter-og.ttf"));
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
          <div style={{ fontSize: 26, color: "#8a1426", textTransform: "uppercase", letterSpacing: 3 }}>{g ? `Ghid · ${g.categorie}` : "Ghid"}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -3, maxWidth: 1000 }}>{g?.titlu ?? "Ghiduri buildwithac"}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter", data: font, weight: 600 }] },
  );
}
