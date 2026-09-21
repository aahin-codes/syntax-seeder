"use client"
import { LucideIcon } from 'lucide-react';
import Styles from "./_Card.module.scss";


type CardProps = {
    className?: "success" | "warn" | "danger" | "more",
    label: string,
    courseList?: string,
    icon: LucideIcon,
    iconStrokeWidth?: number
}

export const Card = ({ className, label, courseList, icon: Icon, iconStrokeWidth = 2 }: CardProps) => {
    return (
        <div className={`${Styles.card} ${className && Styles[className]}`}>
            <div>
                {
                    className === "more" ? (<>
                        <Icon className={Styles.svg} strokeWidth={iconStrokeWidth} />
                        <h3>{label}</h3>
                    </>) : (<>
                        <Icon className={Styles.svg} strokeWidth={iconStrokeWidth} />
                        <h3>{label}</h3>
                        <small>{courseList}</small>
                    </>)
                }
            </div>
        </div>
    )
}
