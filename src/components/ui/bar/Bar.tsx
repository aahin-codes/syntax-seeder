"use client"
import Styles from './_Bar.module.scss';


type BarProps={
    className?:string,
    width?:number | string
}

export const Bar = ({className, width}:BarProps) => {
  return (
   <>
    <div className={`${Styles.bar} ${className &&  Styles[className]}`}>
        <div className={Styles.fill} style={{width:`${width}%`}}></div>
    </div>
   </>
  )
}
