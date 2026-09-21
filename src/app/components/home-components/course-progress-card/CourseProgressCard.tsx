"use client"
import { Level } from "@/types/dataStructures";
import { Bar } from "../../../../components/ui/bar/Bar";
import { Button } from "../../../../components/ui/button/Button";
import Pill from "../../../../components/ui/pill/Pill";
import Styles from "./_CourseProgressCard.module.scss";
import { ArrowRight, LucideIcon } from 'lucide-react';
import { useRouter } from "next/navigation";


type CourseProgressCardProps = {
    title: string,
    topics: string,
    icon: LucideIcon,
    course:string,
    level: Level,
    status?: "Completed" | "In progress",
    progressPercentage: number,
    continueCourse?: boolean,
    urlpath?: string

}

const CourseProgressCard = ({ icon: Icon,course, title, topics, level, status, progressPercentage, continueCourse, urlpath }: CourseProgressCardProps) => {
     const router = useRouter();
    return (
        <div className={Styles['course-card']}>

            <div>
                <div className={Styles['icon-wrapper']}>
                    <Icon className={Styles.svg} />
                </div>
                <div className={Styles['content-wrapper']}>
                    <div>
                        <div className={Styles.left}>
                            <h3>{title}</h3>
                            <small>{topics}</small>
                        </div>
                        <div className={Styles.right}>
                            <Pill label={level} className="success" />
                            <Pill label={status!} className="neutral" />
                        </div>
                    </div>
                    <Bar width={progressPercentage} />
                </div>
                {
                    continueCourse && <>
                    <Button label="Continue" icon={ArrowRight} iconPlacement="right"iconStrokeWidth={2} onClick={()=>{
                        router.push(`/${course}/${urlpath}`);
                    }}/>
                    </>
                }
            </div>

        </div>
    )
}

export default CourseProgressCard