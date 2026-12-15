import Link from "next/link";

// Comutatorul dintre variantele paginii de serviciu (ciornă). Se șterge după ce alege Andrei.
export type Varianta = "a" | "b" | "c";
const VARIANTE: { v: Varianta; nume: string }[] = [
  { v: "a", nume: "A · Documentul" },
  { v: "b", nume: "B · Oferta" },
  { v: "c", nume: "C · Pașii" },
];

/** `?v=` din adresă; orice altceva (lipsă, „x”, listă) înseamnă varianta A. */
export function alegeVarianta(v: string | string[] | undefined): Varianta {
  return v === "b" || v === "c" ? v : "a";
}

export function Comutator({ activ, cale }: { activ: Varianta; cale: string }) {
  return (
    <nav className="sv-comutator" aria-label="Variante">
      {VARIANTE.map((x) => (
        <Link key={x.v} href={`${cale}?v=${x.v}`} scroll={false} aria-current={x.v === activ ? "page" : undefined}>
          {x.nume}
        </Link>
      ))}
    </nav>
  );
}
