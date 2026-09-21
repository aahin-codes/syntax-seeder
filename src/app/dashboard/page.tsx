"use client";
import { useState, useEffect } from "react";
import CheckoutButton from "@/app/components/checkout/CheckoutButton";

type UserInfo = {
    username: string;
    email: string;
    tier: "free" | "pro";
};

export default function Dashboard() {
    const [user, setUser] = useState<UserInfo | null>(null);

    useEffect(() => {
        fetch("/api/auth/me")
            .then((r) => r.json())
            .then((data) => setUser(data.user ?? null))
            .catch(() => null);
    }, []);

    return (
        <div style={{ padding: "2rem" }}>
            <h1>Dashboard</h1>

            {user && (
                <>
                    <p>Welcome, <strong>{user.username}</strong> — {user.tier === "pro" ? "Pro" : "Free"} plan</p>

                    {user.tier === "free" && (
                        <section style={{ marginTop: "2rem" }}>
                            <h2>Unlock Pro Access</h2>
                            <p>Get full access to all pro-tier modules and lessons.</p>
                            <CheckoutButton userEmail={user.email} userName={user.username} />
                        </section>
                    )}

                    {user.tier === "pro" && (
                        <p style={{ color: "#6366f1", fontWeight: 600, marginTop: "1rem" }}>
                            You are on the Pro plan. Enjoy full access!
                        </p>
                    )}
                </>
            )}
        </div>
    );
}
