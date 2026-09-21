import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import { apiSuccess, withApiHandler } from "@/lib/error";
import courseModel from "@/models/course";
import lessonModel from "@/models/lesson";
import moduleModel from "@/models/module";
import { cookies } from "next/headers";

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
    const courses = await courseModel.find({}).select("-__v").lean();
    const modules = await moduleModel.find({}).select("-__v").sort({ courseId: 1, level: 1 }).lean();

   
    // lesson metadata for ALL modules (titles/order — fine to show for browsing),
    // but content itself is fetched separately per-lesson and gated there
    const lessons = await lessonModel.find({}).select("slug courseId moduleId estimatedTime author lastUpdated order").sort({ moduleId: 1, order: 1 }).lean();

    // group lessons by moduleId once, reuse for both module and course totals
    const lessonsByModule = new Map<string, typeof lessons>();
    for (const lesson of lessons) {
        const key = lesson.moduleId;
        if (!lessonsByModule.has(key)) lessonsByModule.set(key, []);
        lessonsByModule.get(key)!.push(lesson);
    }

    const modulesWithAccess = modules.map((m) => {
        const moduleLessons = lessonsByModule.get(m._id) ?? [];
        const totalLessons = moduleLessons.length;
        const totalMinutes = moduleLessons.reduce((sum, l) => sum + (l.estimatedTime ?? 0), 0);

        return {
            ...m,
            locked: !canAccessLevel(m.level, tier),
            totalLessons,
            totalHours: Math.round((totalMinutes / 60) * 10) / 10 // e.g. 8.5
        };
    });
    // course-level totals = sum across all its modules
    const coursesWithTotals = courses.map((c) => {
        const courseModules = modulesWithAccess.filter((m) => m.courseId === c._id);
        const totalLessons = courseModules.reduce((sum, m) => sum + m.totalLessons, 0);
        const totalHours = Math.round(courseModules.reduce((sum, m) => sum + m.totalHours, 0) * 10) / 10;

        return {
            ...c,
            totalLessons,
            totalHours
        };
    });


    // Only expose the first 3 lessons per module for browsing/showcase
    const previewLessons = lessons.filter((l) => {
        const moduleLessons = lessonsByModule.get(l.moduleId) ?? [];
        return moduleLessons.indexOf(l) < 3;
    });

    return apiSuccess({courses: coursesWithTotals, modules: modulesWithAccess, lessons: previewLessons})
    // try {
    //     return Response.json({ status: 200, courses: coursesWithTotals, modules: modulesWithAccess, lessons: previewLessons });
    // } catch (error) {
    //     return Response.json(
    //         { message: error instanceof Error ? error.message : "Unknown error" },
    //         { status: 500 }
    //     );
    // }
})
// export async function GET() {

   
// }