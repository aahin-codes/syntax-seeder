import Link from "next/link";
import Styles from "./_LessonSidebar.module.scss"
import { LockIcon } from "lucide-react";
type Lesson = { slug: string; moduleId: string; order: number };

interface Props {
    courseSlug: string;
    lessons: Lesson[];
    completedSlugs: string[];
    currentSlug: string;
}

export default function LessonSidebar({ courseSlug, lessons, completedSlugs, currentSlug }: Props) {
    const byModule = new Map<string, Lesson[]>();
    for (const lesson of lessons) {
        if (!byModule.has(lesson.moduleId)) byModule.set(lesson.moduleId, []);
        byModule.get(lesson.moduleId)!.push(lesson);
    }

    return (
        <aside className={Styles.sidebar}>
            {Array.from(byModule.entries()).map(([moduleId, moduleLessons]) => (
                <div key={moduleId} className={Styles.moduleGroup}>
                    <div className={Styles.moduleTitle}>{moduleId.split("-").map((m)=> m.charAt(0).toUpperCase()+m.slice(1)).join(" ")}</div>
                    <ul>
                        {moduleLessons
                            .sort((a, b) => a.order - b.order)
                            .map((lesson, i) => {
                                const isCompleted = completedSlugs.includes(lesson.slug);
                                const isCurrent = lesson.slug === currentSlug;
                                const prevLesson = moduleLessons[i - 1];
                                const isSequenceLocked =
                                    i > 0 && !completedSlugs.includes(prevLesson.slug);

                                return (
                                    <li
                                        key={lesson.slug}
                                        className={[
                                            Styles.lessonRow,
                                            isCurrent ? Styles.active : "",
                                            isSequenceLocked ? Styles.locked : "",
                                            isCompleted ? Styles.completed : ""
                                        ].join(" ")}
                                    >
                                        {isSequenceLocked ? (
                                            <span className={Styles.lockedLabel}>{lesson.slug}<LockIcon className={Styles.icon}/></span>
                                        ) : (
                                            <Link href={`/courses/${courseSlug}/${moduleId}/${lesson.slug}`}>
                                                {/* {isCompleted ? "✓ " : ""} */}
                                                {lesson.slug}
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                    </ul>
                </div>
            ))}
        </aside>
    );
}