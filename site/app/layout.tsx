import type { Metadata } from "next";
import { preload } from "react-dom";
import "./fonturi.css";
import "./globals.css";
import "@/components/layout/cadru.css";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/config";
import { PastreazaUtm } from "@/components/PastreazaUtm";
import { BannerCookie } from "@/components/layout/BannerCookie";

// titlul și textul se văd din primul ecran: le cerem devreme (un fișier acoperă toate grosimile)
const PRIMELE = ["/fonts/inter-latin.woff2", "/fonts/instrument-serif-italic-latin.woff2"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Site-uri, automatizări și CRM pentru firme · buildwithac",
  openGraph: { siteName: "buildwithac", locale: "ro_RO", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  PRIMELE.forEach((f) => preload(f, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));
  return (
    <html lang="ro" className="antialiased">
      {/* data-clarity-mask: în înregistrările Clarity tot textul e ascuns, orice ar fi setat în cont (promis în confidențialitate) */}
      <body className="font-inter min-h-full" data-clarity-mask="True">
        <LenisProvider>{children}</LenisProvider>
        <PastreazaUtm />
        <Analytics />
        <BannerCookie />
      </body>
    </html>
  );
}
