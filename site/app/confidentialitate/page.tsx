import type { Metadata } from "next";
import "@/components/nou/nou.css";
import "@/components/nou/ghid/ghid.css";
import { Antet } from "@/components/nou/Antet";
import { PaginaGhid } from "@/components/nou/ghid/PaginaGhid";
import { Subsol } from "@/components/nou/Subsol";
import { ACTUALIZAT, REZUMAT, TextConfidentialitate, TITLURI } from "@/components/confidentialitate/Text";

// Aceeași așezare ca la ghiduri; textul e în components/confidentialitate/Text.tsx.
export const metadata: Metadata = {
  title: "Confidențialitate · buildwithac",
  description: "Ce date strângem pe buildwithac.ro, de ce și ce drepturi ai.",
  alternates: { canonical: "/confidentialitate" },
};

export default function Confidentialitate() {
  return (
    <div className="n-pagina">
      <Antet formular="/#formular" />
      <main className="cf">
        <PaginaGhid
          cuprins={[...TITLURI]}
          titluCuprins="Pe pagina asta"
          cap={
            <>
              <h1>Ce date strângem și <span className="n-gri">ce facem cu <em>ele.</em></span></h1>
              <p className="gp-autor">Confidențialitate. Actualizat la {ACTUALIZAT}.</p>
            </>
          }
          raspuns={REZUMAT[0].toUpperCase() + REZUMAT.slice(1)}
          corp={<TextConfidentialitate />}
        />
      </main>
      <Subsol />
    </div>
  );
}
