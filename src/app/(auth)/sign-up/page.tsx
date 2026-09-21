"use client"
import React, { useState } from 'react'
import { registerAction } from './action';
import { useRouter } from 'next/navigation';
import Styles from "./_signUp.module.scss"
import Link from 'next/link';
import { FaCheck, FaGoogle } from 'react-icons/fa6';
import { signIn } from "next-auth/react";

export default function SignUp() {
  const router = useRouter();
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      const result = await registerAction({ username, email, password, confirmPassword });
      if (!result.success) {
        setErrors(result.errors);
        return;
      }
      router.push('/sign-in');
    } finally {
      setLoading(false);
    }
  }



  return (
    <div className={Styles.loginContainer}>
      <div className={Styles.lcWrapper}>
        <div className={Styles.lcLeft}>
          <small>Join 12,400+ learners</small>
          <h1>Start learning for<span>free today.</span></h1>
          <p>Create your account in 30 seconds. No credit card needed.</p>
          <ul>
            <li><FaCheck />Track your progress across all courses</li>
            <li><FaCheck />Free access to beginner modules</li>
            <li><FaCheck />Earn certificates on completion</li>
            <li><FaCheck />Pick up exactly where you left off</li>
          </ul>
          <p>By signing up you agree to our Terms and Privacy Policy.</p>
        </div>
        <div className={Styles.lcRight}>
          <h2>Create your account</h2>
          <p>Already have one? <Link href="/sign-in">Log in instead</Link></p>
          <form onSubmit={submit}>
            <label htmlFor="username">Username:</label>
            <input type="text" id="username" name="username" required value={username ?? ''} onChange={(e) => setUsername(e.target.value)} />
            {errors?.username && <p>{errors?.username[0]}</p>}

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required value={email ?? ''} onChange={(e) => setEmail(e.target.value)} />
            {errors?.email && <p>{errors?.email[0]}</p>}

            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" required value={password ?? ''} onChange={(e) => setPassword(e.target.value)} />
            {errors?.password && <p>{errors?.password[0]}</p>}

            <label htmlFor="confirmPassword">ConfirmPassword:</label>
            <input type="password" id="confirmPassword" name="confirmPassword" required value={confirmPassword ?? ''} onChange={(e) => setConfirmPassword(e.target.value)} />
            {errors?.confirmPassword && <p>{errors?.confirmPassword[0]}</p>}

            <button type='submit' disabled={loading}>{loading ? 'Loading...' : 'Create free account'}</button>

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
