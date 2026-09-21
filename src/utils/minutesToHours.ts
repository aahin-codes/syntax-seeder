export default function minutesToHours(minutes: number){

    const hours = (minutes / 60).toFixed(2);

    return hours+" hrs"

}