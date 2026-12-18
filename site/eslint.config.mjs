import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // site-ul nou are link-uri <a> intenționat: cu <Link>, Next 16 păstrează pagina veche ascunsă (vezi Antet.tsx)
  {
    files: ["components/nou/**", "app/nou/**"],
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    "public/concepte/_comun/**", // GSAP minificat, copiat din node_modules
    ".next/**",
    ".next-demo/**",
    ".next-prod/**",
    ".next-pdf/**",
    ".next-perf/**",
    "test-results/**",
    "playwright-report/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
