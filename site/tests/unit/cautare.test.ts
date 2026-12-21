import { describe, it, expect } from "vitest";
import { normalizeaza } from "@/lib/cautare";

describe("normalizeaza", () => {
  it("scoate diacriticele și majusculele", () => expect(normalizeaza("ANIMAȚII")).toBe("animatii"));
  it("tratează ț cu sedilă", () => expect(normalizeaza("animaţii")).toBe("animatii"));
  it("tratează ș cu sedilă", () => expect(normalizeaza("şi Ș")).toBe("si s"));
  it("strânge spațiile", () => expect(normalizeaza("  a   b ")).toBe("a b"));
});
