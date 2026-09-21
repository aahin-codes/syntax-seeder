import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import { setupDb, teardownDb, clearDb } from "../setup/db";
import { registerUser } from "@/actions/auth/register";
import { loginUser } from "@/actions/auth/login";
import { refreshSession } from "@/actions/auth/refresh";

beforeAll(setupDb);
afterAll(teardownDb);
afterEach(clearDb);

describe("refreshSession", () => {
  it("returns new tokens on valid session", async () => {
    await registerUser({ username: "u", email: "u@e.com", password: "Test@1234", confirmPassword: "Test@1234" });
    const login = await loginUser({ username: "u", password: "Test@1234" });
    if (!login.success) throw new Error("Login failed");

    const result = await refreshSession(login.sessionId, login.refreshToken);
    expect("accessToken" in result).toBe(true);
  });

  it("returns mismatch on wrong refresh token", async () => {
    await registerUser({ username: "u", email: "u@e.com", password: "Test@1234", confirmPassword: "Test@1234" });
    const login = await loginUser({ username: "u", password: "Test@1234" });
    if (!login.success) throw new Error("Login failed");

    const result = await refreshSession(login.sessionId, "wrong-token");
    expect("reason" in result && result.reason).toBe("mismatch");
  });

  it("returns expired for old session", async () => {
    // force-expire the session in DB then call refresh
  });
});