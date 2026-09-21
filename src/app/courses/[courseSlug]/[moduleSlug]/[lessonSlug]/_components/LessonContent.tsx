"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { markLessonComplete } from "@/actions/progress/markComplete";
import SectionRenderer from "@/components/ui/section-renderer/SectionRenderer";

interface Props {
    courseSlug: string;
    moduleSlug: string;
    lessonSlug: string;
    content: any[];
    isCompleted: boolean;
}

export default function LessonContent({ courseSlug, moduleSlug, lessonSlug, content, isCompleted }: Props) {
    const [completed, setCompleted] = useState(isCompleted);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleMarkComplete() {
        setLoading(true);
        const result = await markLessonComplete(courseSlug, moduleSlug, lessonSlug);
        setLoading(false);
        if (result.success) {
            setCompleted(true);
            router.refresh(); // re-fetches server component data — updates sidebar's unlock state
        }
    }

    return (
        <main className={"Styles.content"}>
            <SectionRenderer content={content} />

            <button onClick={handleMarkComplete} disabled={completed || loading} className={"Styles.markCompleteBtn"}>
                {completed ? "Completed ✓" : loading ? "Saving..." : "Mark as complete"}
            </button>
        </main>
    );
}