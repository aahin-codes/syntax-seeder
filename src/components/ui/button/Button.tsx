"use client"
import Styles from './_Button.module.scss';
import { LucideIcon } from 'lucide-react';

type ButtonProps = {
    label: string,
    className?: string,
    icon?: LucideIcon,
    iconPlacement?: "left" | "right",
    iconStrokeWidth?:number,
    onClick?: () => void;

}

export const Button = ({ label, className, icon:Icon, iconPlacement, iconStrokeWidth = 2, onClick }: ButtonProps) => {
    return (
        <>
            <button className={`${Styles.btn} ${className && Styles[className]}`} onClick={onClick}>
                {Icon && iconPlacement === "left" && <Icon className={Styles.svg} strokeWidth={iconStrokeWidth}/>}
                {label}
                {Icon && iconPlacement === "right" && <Icon className={Styles.svg}  strokeWidth={iconStrokeWidth}/>}
            </button>
        </>
    )
}
