import { describe, it, expect, beforeAll, afterAll, afterEach, beforeEach } from "vitest";
import { setupDb, teardownDb, clearDb } from "../setup/db";
import { registerUser } from "@/actions/auth/register";
import { loginUser } from "@/actions/auth/login";

beforeAll(setupDb);
afterAll(teardownDb);
afterEach(clearDb);

describe("loginUser", () => {
  beforeEach(async () => {
    await registerUser({
      username: "testuser",
      email: "test@example.com",
      password: "Test@1234",
      confirmPassword: "Test@1234",
    });
  });

  it("returns tokens on valid credentials", async () => {
    const result = await loginUser({ username: "testuser", password: "Test@1234" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(result.sessionId).toBeDefined();
    }
  });

  it("rejects wrong password", async () => {
    const result = await loginUser({ username: "testuser", password: "Wrong@1234" });
    expect(result.success).toBe(false);
  });

  it("rejects unknown username", async () => {
    const result = await loginUser({ username: "nobody", password: "Test@1234" });
    expect(result.success).toBe(false);
  });
});