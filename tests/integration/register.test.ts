import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import { setupDb, teardownDb, clearDb } from "../setup/db";
import { registerUser } from "@/actions/auth/register";

beforeAll(setupDb);
afterAll(teardownDb);
afterEach(clearDb);

describe("registerUser", () => {
  const validInput = {
    username: "testuser",
    email: "test@example.com",
    password: "Test@1234",
    confirmPassword: "Test@1234",
  };

  it("creates a user successfully", async () => {
    const result = await registerUser(validInput);
    expect(result.success).toBe(true);
  });

  it("rejects duplicate username", async () => {
    await registerUser(validInput);
    const result = await registerUser(validInput);
    expect(result.success).toBe(false);
    expect(result.errors?.username).toBeDefined();
  });

  it("rejects duplicate email", async () => {
    await registerUser(validInput);
    const result = await registerUser({ ...validInput, username: "otheruser" });
    expect(result.success).toBe(false);
    expect(result.errors?.email).toBeDefined();
  });
});