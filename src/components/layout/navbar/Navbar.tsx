"use client"
import Link from 'next/link';
import Styles from './_Navbar.module.scss';
import { useRouter } from 'next/navigation';
import { usePathname } from "next/navigation";
import { getCurrentUser } from '@/lib/auth/getCurrentUser';

type CurrentUser = {
    username: string,
    tier: "free" | "pro"
} | null

const Navbar = ({userDetails}: { userDetails: CurrentUser } ) => {

    const router = useRouter();
    const pathname = usePathname();
    const user = userDetails;



    return (
        <nav className={Styles["nav"]}>
            <div className={Styles["nav-wrapper"]}>

                <div className={Styles["nw-left"]}>
                    <span>Syntax</span>
                    <span>Seeder</span>
                </div>
                <div className={Styles["nw-middle"]}>
                    <Link href={"courses"}>Courses</Link>
                    {/* <Link href={"roadmap"}>Roadmap</Link> */}
                    <Link href={"pricing"}>Pricing</Link>
                    {/* <Link href={"blog"}>Blog</Link> */}
                    {/* <Link href={"whats-new"}>What's new</Link> */}
                </div>
                <div className={Styles["nw-right"]}>
                    {
                        pathname && pathname.includes("sign-in") && <button type="button" onClick={() => { router.push("sign-up") }}>Sign Up</button>
                    }
                    {
                        pathname && pathname.includes("sign-up") && <button type="button" onClick={() => { router.push("sign-in") }}>Sign in</button>
                    }
                    {
                        pathname && (!pathname.includes("sign-up") && !pathname.includes("sign-in") && !userDetails) && (<><button type="button" onClick={() => { router.push("sign-in") }}>Sign in</button> <button type="button" onClick={() => { router.push("sign-up") }}>Sign Up</button></>)
                    }
                </div>

            </div>

        </nav>
    )
}

export default Navbar