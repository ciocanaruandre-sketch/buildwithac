"use client";

import type { ReactNode } from "react";
import type { CheieServiciu } from "@/lib/contact";

/** Un rând din „Alte servicii”: duce la formular și alege pastila serviciului (ca LinkServiciu de pe homepage). */
export function RandServiciu({ cheie, children }: { cheie: CheieServiciu; children: ReactNode }) {
  return (
    <a className="n-rand" href="#formular" onClick={() => window.dispatchEvent(new CustomEvent("contact:serviciu", { detail: cheie }))}>
      {children}
    </a>
  );
}
