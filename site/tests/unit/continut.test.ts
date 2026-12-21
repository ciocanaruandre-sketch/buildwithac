import { describe, it, expect } from "vitest";
import { incarcaGhiduri } from "@/lib/ghiduri";

describe("conținutul din content/ghiduri", () => {
  it("se încarcă fără erori și are cele 4 ghiduri de lansare", () => {
    const slugs = incarcaGhiduri(undefined, { productie: true }).map((g) => g.slug);
    expect(slugs).toEqual(expect.arrayContaining([
      "cat-costa-un-site-de-prezentare", "ce-trebuie-sa-contina-site-ul-unei-firme", "de-ce-nu-apare-firma-pe-google", "mesaj-automat-whatsapp-business",
    ]));
  });
});
