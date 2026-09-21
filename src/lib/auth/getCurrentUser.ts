import { cookies } from "next/headers"
import { verifyAccessToken } from "./token";
import connectMongo from "../db/dbConnect";
import userModel from "@/models/user";
import mongoose from "mongoose";
import logger from "../logger";

type CurrentUser = {
    username: string,
    tier: "free" | "pro"
} | null
export async function getCurrentUser(): Promise<CurrentUser> {

    const cookie = await cookies();
    const accessToken = cookie.get("accessToken")?.value;
    if (!accessToken) return null;
    const payload = await verifyAccessToken(accessToken);
    if (!payload) return null;

    
    if (!mongoose.Types.ObjectId.isValid(payload.sub)) {
        logger.warn({ event: "auth.invalid_token_sub", sub: payload.sub }, "Invalid ObjectId in token payload");
        return null;
    }

    await connectMongo();
    const user = await userModel.findById(payload.sub).select("username tier").lean();

    if (!user) return null;

    return {
        username: user.username,
        tier: user.tier
    }
}