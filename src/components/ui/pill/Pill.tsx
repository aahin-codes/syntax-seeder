import Styles from "./_Pill.module.scss";

type PillProps={
    label:string,
    className?: "success" | "warn" | "danger" | "neutral",
    onclick?:()=> void
}
const Pill = ({label, className, onclick}:PillProps) => {
  return (
    <span className={`${Styles.pill} ${ className && Styles[className]}`} onClick={onclick}>{label}</span>
  )
}

export default Pill