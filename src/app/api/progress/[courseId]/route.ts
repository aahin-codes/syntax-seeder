import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import { apiSuccess, AppError, withApiHandler } from "@/lib/error";
import lessonModel from "@/models/lesson";
import progressModel from "@/models/progress";
import { cookies } from "next/headers";

export const GET = withApiHandler( async (request, {params}) => {

     await connectMongo();

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;

    if (!payload) {
        throw new AppError(401,"Login required");
        // return NextResponse.json({ message: "Login required" }, { status: 401 })
    }

    const userId = payload.sub as string;
    const { courseId } =await params;

    const lessons = await lessonModel
        .find({ courseId })
        .select("slug moduleId order")
        .sort({ moduleId: 1, order: 1 })
        .lean();

    const progress = await progressModel.findOne({ userId, courseId }).lean();
    const completedEntries = progress?.completedLessons ?? [];
    const completedSlugs = completedEntries.map((c: { slug: string; moduleId: string; completedAt: Date }) => c.slug);

    const lessonsByModule = new Map<string, typeof lessons>();
    for (const lesson of lessons) {
        const key = lesson.moduleId;
        if (!lessonsByModule.has(key)) lessonsByModule.set(key, []);
        lessonsByModule.get(key)!.push(lesson);
    }

    const moduleProgress = Array.from(lessonsByModule.entries()).map(([moduleId, moduleLessons]) => {
        const total = moduleLessons.length;
        const completed = moduleLessons.filter((l) => completedSlugs.includes(l.slug)).length;
        const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

        return { moduleId, totalLessons: total, completedLessons: completed, percent };
    });

    const totalLessons = lessons.length;
    const totalCompleted = completedSlugs.length;
    const coursePercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

    return apiSuccess({
        status: 200,
        courseId,
        coursePercent,
        modules: moduleProgress,
        completedLessons: completedEntries, // now includes completedAt per lesson, for future use
    });
    // return Response.json({
    //     status: 200,
    //     courseId,
    //     coursePercent,
    //     modules: moduleProgress,
    //     completedLessons: completedEntries, // now includes completedAt per lesson, for future use
    // });
})

// export async function GET(request: NextRequest, { params }: { params: { courseId: string } }) {

   
// }