import { describe, it, expect } from "vitest";
import { canAccessLevel } from "@/lib/access/canAccessLevel";

describe("canAccessLevel", () => {
  it("guest can access Beginner", () => {
    expect(canAccessLevel("Beginner", "guest")).toBe(true);
  });
  it("guest cannot access Intermediate", () => {
    expect(canAccessLevel("Intermediate", "guest")).toBe(false);
  });
  it("free can access Intermediate", () => {
    expect(canAccessLevel("Intermediate", "free")).toBe(true);
  });
  it("free cannot access Advanced", () => {
    expect(canAccessLevel("Advanced", "free")).toBe(false);
  });
  it("pro can access everything", () => {
    expect(canAccessLevel("Advanced", "pro")).toBe(true);
  });
});