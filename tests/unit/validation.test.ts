import { describe, it, expect } from "vitest";
import { RegisterSchema, loginSchema } from "@/lib/validation/auth";

describe("RegisterSchema", () => {
  it("rejects reserved username", () => {
    const result = RegisterSchema.safeParse({
      username: "admin",
      email: "a@b.com",
      password: "Test@1234",
      confirmPassword: "Test@1234",
    });
    expect(result.success).toBe(false);
  });

  it("rejects password without special character", () => {
    const result = RegisterSchema.safeParse({
      username: "validuser",
      email: "a@b.com",
      password: "Password1",
      confirmPassword: "Password1",
    });
    expect(result.success).toBe(false);
  });

  it("rejects mismatched passwords", () => {
    const result = RegisterSchema.safeParse({
      username: "validuser",
      email: "a@b.com",
      password: "Test@1234",
      confirmPassword: "Different@1",
    });
    expect(result.success).toBe(false);
  });

  it("accepts valid input", () => {
    const result = RegisterSchema.safeParse({
      username: "validuser",
      email: "a@b.com",
      password: "Test@1234",
      confirmPassword: "Test@1234",
    });
    expect(result.success).toBe(true);
  });
});