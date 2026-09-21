
"use server";

import { RegisterSchema } from "@/lib/validation/auth";
import { registerUser } from "@/actions/auth/register";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rateLimit";

export async function registerAction(values: { username: string; email: string; password: string; confirmPassword: string }) {


  const parsed = RegisterSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const ip = (await headers()).get("x-forwarded-for") ?? "unknown";
  const key = `register:${ip}`;
  const limit = checkRateLimit(key, 3, 60 * 60 * 1000); // 3 accounts per hour per IP

  if (!limit.allowed) {
    return { errors: { form: ["Too many sign-up attempts. Try again later."] } };
  }
  const result = await registerUser(parsed.data);


  return result;
}