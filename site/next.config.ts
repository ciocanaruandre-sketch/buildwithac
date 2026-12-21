import type { NextConfig } from "next";

const TUTORIALE_VECHI = [
  "animatii-video-cu-claude",
  "claude-tradingview-mcp",
  "clipuri-cu-claude-pe-vocea-ta",
  "harvey-agent-clienti",
  "raspuns-in-primul-minut",
  "site-uri-fara-aer-de-ai",
];

const nextConfig: NextConfig = {
  /* config options here */
  // testele cu 15 ghiduri pornesc un al doilea server, cu alt dosar de build
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  // doar serverul de dev: iPhone-ul lui Andrei, din aceeași rețea Wi-Fi, deschide http://192.168.1.131:3000
  // (altfel Next blochează scripturile și butoanele nu merg); dacă se schimbă adresa calculatorului, se schimbă aici
  allowedDevOrigins: ["192.168.1.131"],
  // PDF-urile tutorialelor vechi: link-uri trimise deja pe Instagram, nelistate și neindexate
  async headers() {
    return [
      { source: "/pdf/:fisier*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // site-urile concept: firme inventate, nu trebuie să apară în căutări
      { source: "/concepte/:cale*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  // tutorialele AI și newsletterul au ieșit de pe site (2026-12-21); link-urile vechi duc la ghidurile de azi
  async redirects() {
    return TUTORIALE_VECHI.map((slug) => ({ source: `/ghiduri/${slug}`, destination: "/ghiduri", permanent: true }));
  },
  // site-urile concept sunt pagini statice, fără meniul și subsolul site-ului
  async rewrites() {
    return [{ source: "/concepte/:slug", destination: "/concepte/:slug/index.html" }];
  },
  // PDF-urile sunt fișiere statice: nu au ce căuta în funcțiile paginilor (cheia e un glob, deci nu „[slug]”)
  outputFileTracingExcludes: { "/*": ["./public/pdf/**"] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
