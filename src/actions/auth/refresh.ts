import { compareToken, hashToken } from "@/lib/auth/hash";
import { createAccessToken, createRefreshToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import logger from "@/lib/logger";
import sessionModel from "@/models/session";
import userModel from "@/models/user";


type RefreshResult =
    | { accessToken: string; refreshToken: string; sessionId: string }
    | { reason: "no_session" | "revoked" | "expired" | "mismatch" };

export async function refreshSession(sessionId: string, refreshToken: string): Promise<RefreshResult> {

    await connectMongo();

    const session = await sessionModel.findById(sessionId);
    if (!session) {
        return { reason: "no_session" };
    }
    if (session.revoked) {
        logger.warn({
            event: "auth.refresh.revoked",
            sessionId,
            userId: session.userId,
        }, "Refresh attempted on revoked session");
        return { reason: "revoked" };
    }
    // if (session.revoked) {
    //     return { reason: "revoked" };
    // }
    if (session.expiresAt.getTime() < Date.now()) {
        await sessionModel.deleteOne({ _id: session._id });
        return { reason: "expired" };
    }
    const matches = await compareToken(refreshToken, session.refreshHashToken);
    // if (!matches) {
    //     session.revoked = true;
    //     await session.save();
    //     return { reason: "mismatch" };
    // }
    if (!matches) {
        logger.warn({
            event: "auth.refresh.mismatch",
            sessionId,
            userId: session.userId,
        }, "Token mismatch — session revoked (possible token theft)");
        session.revoked = true;
        await session.save();
        return { reason: "mismatch" };
    }
    const userId = session.userId.toString();
    const user = await userModel.findById(userId).select("tier").lean();
    let tier = (user?.tier as "free" | "pro") ?? "free";

    // if (tier === "pro") {
    //     const haltedSub = await Subscription.findOne({ userId, status: "halted" });
    //     if (haltedSub?.gracePeriodEndsAt && haltedSub.gracePeriodEndsAt.getTime() < Date.now()) {
    //         await userModel.updateOne({ _id: userId }, { tier: "free" });
    //         await Subscription.updateOne({ _id: haltedSub._id }, { status: "expired" });
    //         tier = "free";
    //     }
    // }
    const newAccessToken = await createAccessToken(userId, tier);
    const newRefreshToken = await createRefreshToken(userId);
    const newRefreshHashToken = await hashToken(newRefreshToken);

    // ATOMIC rotation: only succeeds if refreshHashToken still matches what we just
    // verified above. If a concurrent request already rotated it, this update
    // matches zero documents — the loser of the race gets updatedSession === null.
    const updatedSession = await sessionModel.findOneAndUpdate(
        { _id: session._id, refreshHashToken: session.refreshHashToken },
        { refreshHashToken: newRefreshHashToken, lastUsedAt: new Date() },
        { new: true }
    );

    // session.refreshHashToken = newRefreshHashToken;
    // session.lastUsedAt = new Date();
    // await session.save();

    if (!updatedSession) {
        // lost the race — another concurrent refresh already rotated this session's token
        logger.warn({ event: "auth.refresh.race", sessionId }, "Concurrent refresh race lost");
        return { reason: "mismatch" };
    }

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        sessionId: session._id.toString(),
    }

}