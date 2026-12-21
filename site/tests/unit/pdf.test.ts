import { describe, it, expect, vi, afterEach } from "vitest";
import nextConfig from "@/next.config";
import robots from "@/app/robots";

describe("PDF-urile nu se indexează", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("/pdf/ primește noindex", async () => {
    const h = await nextConfig.headers!();
    expect(h).toContainEqual({ source: "/pdf/:fisier*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
  });
  it("robots lasă /pdf/ deschis în producție, ca crawlerul să vadă noindex", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });
});
