import { canAccessLevel, Tier } from '@/lib/access/canAccessLevel';
import { verifyAccessToken } from '@/lib/auth/token';
import connectMongo from '@/lib/db/dbConnect';
import contentModel from '@/models/content';
import lessonModel from '@/models/lesson';
import moduleModel from '@/models/module';
import progressModel from '@/models/progress';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LessonSidebar from './_components/LessonSidebar';
import LessonContent from './_components/LessonContent';


interface PageProps {
    params: { courseSlug: string; moduleSlug: string; lessonSlug: string };
}
export default async function LessonPage({ params }: PageProps) {
    const { courseSlug, moduleSlug, lessonSlug } = await params;

    await connectMongo();

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;
    const tier: Tier = payload ? (payload.tier as "free" | "pro") : "guest";
    const userId = payload?.sub as string | undefined;
 
    const courseModule = await moduleModel.findById(moduleSlug).select("level courseId").lean();
    if (!courseModule) redirect("/courses");
    // tier gate — same rule as the content API, re-checked here for the page itself
    if (!canAccessLevel(courseModule.level, tier)) {
        redirect(tier === "guest" ? "/sign-in" : "/pricing");
    }
    // all lessons in this course, for the sidebar + sequence checks
    const allLessons = await lessonModel
        .find({ courseId: courseSlug })
        .select("slug moduleId order")
        .lean();

    const currentLesson = allLessons.find(
        (l) => l.moduleId === moduleSlug && l.slug === lessonSlug
    );
    if (!currentLesson) redirect("/courses");

    const contentId = `${courseSlug}__${moduleSlug}__${lessonSlug}`;
    const content = await contentModel.findById(contentId).select("content").lean();
    if (!content) redirect("/courses");

    // progress — only meaningful for logged-in users
    let completedSlugs: string[] = [];
    if (userId) {
        const progress = await progressModel.findOne({ userId, courseId: courseSlug }).lean();
        completedSlugs = (progress?.completedLessons ?? []).map((c: { slug: string }) => c.slug);
    }
  return (
    <div>
        <LessonSidebar
                courseSlug={courseSlug}
                lessons={allLessons}
                completedSlugs={completedSlugs}
                currentSlug={lessonSlug}
            />
            <LessonContent
                courseSlug={courseSlug}
                moduleSlug={moduleSlug}
                lessonSlug={lessonSlug}
                content={content.content}
                isCompleted={completedSlugs.includes(lessonSlug)}
            />
    </div>
  )
}

