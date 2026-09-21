import { describe, it, expect, beforeEach } from "vitest";
import { checkRateLimit } from "@/lib/rateLimit";

describe("checkRateLimit", () => {
  it("allows first attempt", () => {
    const result = checkRateLimit("test-key-1", 3, 60000);
    expect(result.allowed).toBe(true);
  });

  it("blocks after max attempts", () => {
    const key = "test-key-2";
    checkRateLimit(key, 2, 60000);
    checkRateLimit(key, 2, 60000);
    const result = checkRateLimit(key, 2, 60000);
    expect(result.allowed).toBe(false);
  });
});