/** Fără diacritice, litere mici, un singur spațiu între cuvinte. */
export function normalizeaza(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
