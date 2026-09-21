"use server"

import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import { canAccessLevel } from "@/lib/access/canAccessLevel";
import progressModel from "@/models/progress";
import moduleModel from "@/models/module";
import { cookies } from "next/headers";

export async function markLessonComplete(courseId: string, moduleId: string, lessonSlug: string) {

    if (!courseId || !moduleId || !lessonSlug) {
        return { success: false, message: "Invalid input" };
    }
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;

    if (!payload) {
        return { success: false, message: "Login required" };
    }

    const userId = payload.sub as string; // derived server-side, never trusted from the caller
    const tier = payload.tier as "free" | "pro";

    await connectMongo();

    // --- tier/access check — same gate as content API ---
    const courseModule = await moduleModel.findById(moduleId).select("level").lean();
    if (!courseModule) {
        return { success: false, message: "Module not found" };
    }
    if (!canAccessLevel(courseModule.level, tier)) {
        return { success: false, message: "Upgrade required to mark this lesson complete" };
    }
    const existing = await progressModel.findOne({
        userId,
        courseId,
        "completedLessons.slug": lessonSlug
    })

    if (existing) {
        return { success: true }
    }

    await progressModel.updateOne(
        { userId, courseId },
        {
            $push: { completedLessons: { slug: lessonSlug, moduleId, completedAt: new Date() } },
            $set: { updatedAt: new Date() }
        },
        {
            upsert: true
        }
    )
    return { success: true }
}
