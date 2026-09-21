import Styles from './_CourseCard.module.scss'
import { BookOpenText, Clock, Crown, Lock, MoveRight, Play } from 'lucide-react'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGitAlt, FaDatabase } from 'react-icons/fa6'
import { SiTypescript, SiNextdotjs, SiMongodb, SiPostgresql, SiTailwindcss, SiGraphql } from 'react-icons/si'
import type { IconType } from 'react-icons'
import Link from 'next/link'

const COURSE_ICONS: Record<string, IconType> = {
    html: FaHtml5,
    css: FaCss3Alt,
    javascript: FaJs,
    js: FaJs,
    typescript: SiTypescript,
    ts: SiTypescript,
    react: FaReact,
    nextjs: SiNextdotjs,
    'next.js': SiNextdotjs,
    nodejs: FaNodeJs,
    'node.js': FaNodeJs,
    node: FaNodeJs,
    python: FaPython,
    git: FaGitAlt,
    mongodb: SiMongodb,
    mongo: SiMongodb,
    postgresql: SiPostgresql,
    postgres: SiPostgresql,
    sql: FaDatabase,
    tailwind: SiTailwindcss,
    tailwindcss: SiTailwindcss,
    graphql: SiGraphql,
}

const LEVEL_ORDER = ["Beginner", "Intermediate", "Advanced"]

function getCourseIcon(title: string): IconType {
    const key = title.toLowerCase().replace(/\s+/g, '')
    for (const [k, Icon] of Object.entries(COURSE_ICONS)) {
        if (key.includes(k)) return Icon
    }
    return FaDatabase
}

type LessonTier = "guest" | "free" | "pro"

type PreviewLesson = {
    slug: string
    moduleId: string
}

type CourseModule = {
    _id: string
    title: string
    slug: string
    level: string
    locked: boolean
    totalLessons: number
    totalHours: number
}

export type CourseCardProps = {
    _id: string
    title: string
    slug: string
    category: string
    totalLessons: number
    totalHours: number
    modules: CourseModule[]
    previewLessons: PreviewLesson[]
}

function lessonTierFromLevel(level: string): LessonTier {
    if (level === "Intermediate") return "free"
    if (level === "Advanced") return "pro"
    return "guest"
}

function moduleHTMLizer({ modules, previewLessons, courseName, courseSlug }: { modules: CourseModule[], previewLessons: PreviewLesson[], courseName: string, courseSlug: string }) {
    const sorted = [...modules].sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level))
    return sorted.map((module) => {
        const type = module.level.toLowerCase()
        const tier = lessonTierFromLevel(module.level)
        const lessons = previewLessons.filter((l) => l.moduleId === module._id)

        return (
            <div className={Styles.mCell} key={courseName + module.title}>
                <span className={`${Styles.mBadge} ${type === "intermediate" && Styles.i} ${type === "advanced" && Styles.a}`}>{type.charAt(0).toUpperCase()+type.slice(1)}</span>
                <h3 className={Styles.mName}>{module.title}</h3>
                <div className={Styles.mStats}>
                    <div className={Styles.mStat}>
                        <BookOpenText className={Styles.icon} />
                        {module.totalLessons} lessons
                    </div>
                    <div className={Styles.mStat}>
                        <Clock className={Styles.icon} /> {module.totalHours} hrs
                    </div>
                </div>
                <div className={Styles.mlMini}>
                    {lessons.map((lesson) => (
                        <div className={Styles.mlRow} key={lesson.slug}>
                            <span>{lesson.slug.split("-").join(" ").charAt(0).toUpperCase() + `${lesson.slug.split("-").join(" ").length > 30 ? lesson.slug.split("-").join(" ").slice(1,30)+"..." :lesson.slug.split("-").join(" ").slice(1)}`}</span>
                            <span className={`${Styles.mlTier} ${tier === "free" && Styles.free} ${tier === "pro" && Styles.pro}`}>
                                {tier === "pro" ? <Crown className={Styles.icon} /> : tier === "free" ? <Lock className={Styles.icon} /> : null}
                                {tier === "guest" ? "Free" : tier === "free" ? "Sign up" : "Pro"}
                            </span>
                        </div>
                    ))}
                </div>
                <div className={`${Styles.mCta} ${type === "intermediate" && Styles.free} ${type === "advanced" && Styles.pro}`}>
                    {type === "beginner" && <Link href={`/courses/${courseSlug}/${module.slug}/${lessons[0]?.slug ?? ''}`}><Play className={Styles.icon} /> Start free</Link>}
                    {type === "intermediate" && <Link href={`/courses/${courseSlug}/${module.slug}/${lessons[0]?.slug ?? ''}`}><Lock className={Styles.icon} /> Sign up to unlock</Link>}
                    {type === "advanced" && <Link href={`/courses/${courseSlug}/${module.slug}/${lessons[0]?.slug ?? ''}`}><Crown className={Styles.icon} /> Pro only</Link>}
                </div>
            </div>
        )
    })
}

const CourseCard = ({ title, slug, category, modules, previewLessons }: CourseCardProps) => {
    const CourseIcon = getCourseIcon(title)
    const levels = modules.map((m) => m.level)
    const hasAdvanced = levels.includes("Advanced")
    const hasIntermediate = levels.includes("Intermediate")
    const rangeLabel = hasAdvanced ? "Advanced" : hasIntermediate ? "Intermediate" : "Beginner"
    const freeToStart = modules.some((m) => !m.locked)

    return (
        <>
            <div className={Styles.courseCard}>
                <div className={Styles.ccHead}>
                    <div className={Styles.ccLeft}>
                        <div className={Styles.ccIcon}>
                            <CourseIcon />
                        </div>
                        <div>
                            <div className={Styles.ccName}>{title}</div>
                            <div className={Styles.ccDesc}>{category.charAt(0).toUpperCase()+category.slice(1)}</div>
                        </div>
                    </div>
                    <div className={Styles.ccRight}>
                        <span className={`${Styles.badge} ${Styles.badgeType}`}>Beginner <MoveRight className={Styles.icon} /> {rangeLabel}</span>
                        <span className={`${Styles.badge} ${Styles.badgeModule}`}>{modules.length} modules</span>
                        {freeToStart && <span className={Styles.badge}>Free to start</span>}
                    </div>
                </div>
                <div className={Styles.modulesRow}>
                    {moduleHTMLizer({ modules, previewLessons, courseName: title, courseSlug: slug })}
                </div>
            </div>
        </>
    )
}

export default CourseCard;