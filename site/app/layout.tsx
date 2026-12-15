import type { Metadata } from "next";
import { preload } from "react-dom";
import "./fonturi.css";
import "./globals.css";
import "@/components/layout/cadru.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/config";
import { PastreazaUtm } from "@/components/PastreazaUtm";
import { BannerCookie } from "@/components/layout/BannerCookie";
import { AscundePeNou } from "@/components/layout/AscundePeNou";

// titlurile și textul se văd din primul ecran: le cerem devreme (un fișier acoperă toate grosimile)
const PRIMELE = ["/fonts/unbounded-latin.woff2", "/fonts/inter-latin.woff2"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "buildwithac · site-uri și automatizări cu AI",
  description: "Site-uri de la zero și automatizări cu AI pentru firme mici, plus ghiduri gratuite în română.",
  openGraph: { siteName: "buildwithac", locale: "ro_RO", type: "website", images: ["/hero/l2.webp"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  PRIMELE.forEach((f) => preload(f, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));
  return (
    <html lang="ro" className="antialiased">
      {/* data-clarity-mask: în înregistrările Clarity tot textul e ascuns, orice ar fi setat în cont (promis în confidențialitate) */}
      <body className="font-inter bg-ink text-cream min-h-full" data-clarity-mask="True">
        <LenisProvider>
          <AscundePeNou><Nav /></AscundePeNou>
          {children}
          <AscundePeNou><Footer /></AscundePeNou>
        </LenisProvider>
        <PastreazaUtm />
        <Analytics />
        <BannerCookie />
      </body>
    </html>
  );
}
