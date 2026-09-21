import { describe, it, expect } from "vitest";
import { AppError, handleApiError, apiSuccess } from "@/lib/error";

describe("handleApiError", () => {
  it("returns correct status for AppError", async () => {
    const res = handleApiError(new AppError(404, "Not found"));
    const body = await res.json();
    expect(res.status).toBe(404);
    expect(body.success).toBe(false);
    expect(body.error).toBe("Not found");
  });

  it("returns 500 for unknown errors", async () => {
    const res = handleApiError(new Error("something broke"));
    expect(res.status).toBe(500);
  });
});

describe("apiSuccess", () => {
  it("wraps data correctly", async () => {
    const res = apiSuccess({ user: "abc" });
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.user).toBe("abc");
  });
});