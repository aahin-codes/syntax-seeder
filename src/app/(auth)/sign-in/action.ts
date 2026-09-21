
"use server";

import { loginSchema } from "@/lib/validation/auth";
import { loginUser } from "@/actions/auth/login";
import { cookies, headers } from "next/headers";
import { setAuthCookies } from "@/lib/auth/cookies";
import { checkRateLimit } from "@/lib/rateLimit";

export async function loginAction({ username, password }: { username: string, password: string }) {


  const values = {
    username,
    password
  };


  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }


  const ip = (await headers()).get("x-forwarded-for") ?? "unknown";
  const key = `login:${ip}:${username.toLowerCase()}`;
  const limit = checkRateLimit(key, 5, 15 * 60 * 1000); // 5 attempts per 15 min

  if (!limit.allowed) {
    return { errors: { form: ["Too many attempts. Try again later."] } };
  }
  const result = await loginUser(parsed.data);

  if (!result.success) {
    return { success: false, errors: result.errors };
  }

  const cookieStore = await cookies();
  setAuthCookies(cookieStore, {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    sessionId: result.sessionId,
  });




  return { success: true, message: "Logged in successfully" };
}