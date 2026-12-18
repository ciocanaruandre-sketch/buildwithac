import type { Metadata } from "next";
import { ACTUALIZAT, REZUMAT, TextConfidentialitate } from "@/components/confidentialitate/Text";
import { Aurora } from "@/components/layout/Aurora";
import "./confidentialitate.css";

export const metadata: Metadata = {
  title: "Confidențialitate · buildwithac",
  description: "Ce date strângem pe buildwithac.ro, de ce și ce drepturi ai.",
};

export default function Confidentialitate() {
  return (
    <main className="legal">
      <Aurora />
      <article>
        <div className="eb">Confidențialitate</div>
        <h1>Ce date strângem și <span className="serif gtxt">ce facem cu ele.</span></h1>
        <p className="upd">Actualizat la {ACTUALIZAT}</p>

        <p>Pe scurt: {REZUMAT}</p>

        <TextConfidentialitate />
      </article>
    </main>
  );
}
