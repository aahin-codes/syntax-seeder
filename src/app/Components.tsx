"use client"
import { ArrowLeftIcon, ArrowRight, Globe } from "lucide-react";
import { Bar } from "../components/ui/bar/Bar";
import { Button } from "../components/ui/button/Button";
import { Card } from "./components/home-components/card/Card";
import Pill from "../components/ui/pill/Pill";
import { logoutAction, logoutAllDevicesAction } from "./(auth)/_sign-out/actions";
import { redirect } from "next/navigation";
import TierBadge from "./components/common/TierBadge";


const Components = () => {

    
    return (
        <div style={{ "margin": "10px", "padding": "10px" }}>
            <TierBadge tier="pro"/>
            <TierBadge tier="free"/>
            <button onClick={async ()=>{
                await logoutAction();
                redirect('/sign-in');
            }}>Logout</button>
            <button onClick={async ()=>{
                await logoutAllDevicesAction();
                redirect('/sign-in');
            }}>Logout All</button>
            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Bar and Its Variety</h2>
                <Bar width="40" className="primary" />
                <Bar width="40" />
            </section>
            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Button and Its Variety</h2>
                <Button label="Default" icon={ArrowRight} iconPlacement={"right"} />
                <Button className="light" label="Light" icon={ArrowLeftIcon} iconPlacement={"left"} />
                <Button className="success" label="Success" />
                <Button className="success-light" label="Success Light" />
                <Button className="warn" label="Warn" />
                <Button className="warn-light" label="Warn Light" />
                <Button className="danger" label="Danger " />
                <Button className="danger-light" label="Danger Light" />
            </section>

            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Home Components</h2>
                <Card label="HTML" courseList="5 Courses" icon={Globe} />
                <Card className="success" label="CSS" courseList="5 Courses" icon={Globe} />
                <Card className="warn" label="JS" courseList="5 Courses" icon={Globe} />
                <Card className="danger" label="React" courseList="5 Courses" icon={Globe} />
                <Card className="more" label="More Soon" icon={Globe} />

            </section>
            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Pill</h2>
                <Pill label="sample 1" />
                <Pill label="Free" className="success" />
                <Pill label="sample 3" className="warn" />
                <Pill label="sample 4" className="danger" />
                <Pill label="sample 5" className="neutral" />

            </section>

            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Course Card</h2>

                {/* <CourseProgressCard icon={Globe} title="HTML Fundamentals" topics="5 mins" category="Beginner" status="In progress" progressPercentage={23} continueCourse={true} />
                <CourseProgressCard icon={Globe} title="HTML Fundamentals" topics="5 mins" category="Beginner" status="In progress" progressPercentage={63} /> */}


            </section>
            <section style={{ "display": "flex", "flexDirection": "column", "gap": "15px", "margin": "20px 0px" }}>
                <h2>Aside Bar</h2>
                
            </section>

        </div>
    )
}

export default Components;