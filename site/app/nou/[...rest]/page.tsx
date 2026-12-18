import { notFound } from "next/navigation";

// Până la lansare: adresele greșite de sub /nou primesc 404-ul nou (altfel Next îl arată pe cel vechi, app/not-found.tsx).
// La lansare, app/nou/not-found.tsx devine app/not-found.tsx, iar fișierul ăsta se șterge.
export default function AdresaGresita() {
  notFound();
}
