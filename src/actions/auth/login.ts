
import bcrypt from "bcryptjs";
import userModel from "@/models/user";
import sessionModel from "@/models/session";
import connectMongo from "@/lib/db/dbConnect";
import { createAccessToken, createRefreshToken } from "@/lib/auth/token";
import { hashToken } from "@/lib/auth/hash";
import type { LoginInput } from "@/lib/validation/auth";
import { REFRESH_TOKEN_TTL_MS } from "@/lib/auth/config";
import logger from "@/lib/logger";


type LoginResult =
  | { success: true; accessToken: string; refreshToken: string; sessionId: string }
  | { success: false; errors: Record<string, string[]> };


export async function loginUser(input: LoginInput):Promise<LoginResult>  {
  await connectMongo();

  const { username, password } = input;

  const user = await userModel.findOne({
    username: username.toLowerCase()
  })

  if(!user){
    logger.warn({ event: "auth.login.failed", username, reason: "user_not_found" }, "Failed login attempt");
        return { success: false, errors: { form: ["Invalid credentials"] } };
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if(!passwordMatch){
    logger.warn({
    event: "auth.login.failed",
    username: username,
    reason: "invalid_password",
  }, "Failed login attempt");
    return {success: false, errors:{form:["Invalid credentials"]}}
  }
  const userId = user._id.toString();
  const tier = (user.tier as "free" | "pro") ?? "free";

  const accessToken = await createAccessToken(userId, tier);
  const refreshToken = await createRefreshToken(userId);
  const refreshHashToken = await hashToken(refreshToken);

  const session = await sessionModel.create({
    userId,
    refreshHashToken,
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
    lastUsedAt: new Date(),
  })

  
  

  return { success: true, accessToken, refreshToken, sessionId: session._id.toString()};
}



// 