"use client"
import React, { useState } from 'react'
import { loginAction } from './action';
import { signIn } from "next-auth/react";
import Styles from "./_signIn.module.scss";
import Link from 'next/link';
import { GiProgression } from 'react-icons/gi';
import { IoIosTimer } from 'react-icons/io';
import { TbCertificate } from 'react-icons/tb';
import { MdLogin } from 'react-icons/md';
import { FaGoogle } from 'react-icons/fa6';
import { LuBadgeInfo } from 'react-icons/lu';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [errors, setErrors] = useState<any>({});
    const [loading, setLoading] = useState(false);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');


    async function submit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        try {
            const result = await loginAction({ username, password });
            if (!result.success) {
                setErrors(result.errors);
                return;
            }
            router.push('/');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={Styles.loginContainer}>
            <div className={Styles.lcWrapper}>
                <div className={Styles.lcLeft}>
                    <small>Welcome back</small>
                    <h1>Pick up right where <span>you left off.</span></h1>
                    <p>Your progress is saved. Log in and continue from exactly the lesson you stopped at.</p>
                    <ul>
                        <li><IoIosTimer className={Styles.icon} />Streak is waiting — don't break it</li>
                        <li><GiProgression className={Styles.icon} />Progress synced across all devices</li>
                        <li><TbCertificate className={Styles.icon} />Certificates saved to your profile</li>
                    </ul>
                    <div>No account? <Link href="/sign-up">Sign up free</Link> </div>
                </div>
                <div className={Styles.lcRight}>
                    <h2>Log in to your account</h2>
                    <p>New here? <Link href="/sign-up">Create a free account</Link></p>
                    <form onSubmit={submit}>
                        <label htmlFor="username">Username:</label>
                        <input className={errors?.form && Styles.active} type="text" id="username" name="username" value={username ?? ''} required onChange={(e) => setUsername(e.target.value)} />


                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" required value={password ?? ''} onChange={(e) => setPassword(e.target.value)} />


                        {errors?.form && <p><LuBadgeInfo className={Styles.icon} />{errors.form[0]}</p>}
                        <button type="submit" disabled={loading}>{loading ? "Loading..." : <><MdLogin className={Styles.icon} />Login</>}</button>

                    </form>
                    <div className={Styles.hrLine}><span></span>or<span></span></div>
                    <button onClick={() =>
                        signIn("google")
                    }><FaGoogle className={Styles.icon} /> Continue with Google
                    </button>
                </div>
            </div>

        </div>
    )
}
