import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import moduleModel from "@/models/module";
import contentModel from "@/models/content";
import { cookies } from "next/headers";
import { apiSuccess, AppError, withApiHandler } from "@/lib/error";

function canAccessLevel(level: string, tier: "guest" | "free" | "pro"): boolean {
    if (level === "Beginner") return true;
    if (level === "Intermediate") return tier === "free" || tier === "pro";
    return tier === "pro";
}

export const GET = withApiHandler( async (req, {params}) => {
    

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;
    const tier: "guest" | "free" | "pro" = payload ? (payload.tier as "free" | "pro") : "guest";

    await connectMongo();
    const { contentId } = await params; // e.g. "html__html-fundamentals__text-format"

    const parts = contentId.split("__");
    if (parts.length !== 3) {
        throw new AppError(400, "Invalid content id")
        // return Response.json({ message: "Invalid content id" }, { status: 400 });
    }
    const [, moduleId] = parts;

    const module = await moduleModel.findById(moduleId).select("level").lean();
    if (!module) {
        throw new AppError(404, "Module not found");
        // return Response.json({ message: "Module not found" }, { status: 404 });
    }

    // the real gate — re-checked here regardless of what the frontend showed
    if (!canAccessLevel(module.level, tier)) {

        throw new AppError(403, "This lesson requires an upgrade")
        // return Response.json(
        //     { message: "This lesson requires an upgrade", requiredLevel: module.level },
        //     { status: 403 }
        // );
    }

    const content = await contentModel.findById(contentId).select("content").lean();
    if (!content) {
         throw new AppError(404, "Content not found")
        // return Response.json({ message: "Content not found" }, { status: 404 });
    }

    return apiSuccess(content.content)
    // return Response.json({ status: 200, content: content.content });
})
