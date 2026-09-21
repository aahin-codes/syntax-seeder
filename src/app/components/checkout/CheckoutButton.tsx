"use client";
import { useState } from "react";
import Styles from "./_CheckoutButton.module.scss";

declare global {
    interface Window {
        // Razorpay checkout script sets this global
        Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
    }
}

type RazorpayOptions = {
    key: string;
    amount: number;
    currency: string;
    order_id: string;
    name: string;
    description: string;
    handler: (response: RazorpayResponse) => void;
    prefill?: { name?: string; email?: string };
    theme?: { color?: string };
    modal?: { ondismiss?: () => void };
};

type RazorpayInstance = { open: () => void };

type RazorpayResponse = {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
};

type Props = {
    userEmail?: string;
    userName?: string;
};

function loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
        if (document.getElementById("razorpay-checkout-js")) {
            resolve(true);
            return;
        }
        const script = document.createElement("script");
        script.id = "razorpay-checkout-js";
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

export default function CheckoutButton({ userEmail, userName }: Props) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    async function handleUpgrade() {
        setLoading(true);
        setError(null);

        try {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                setError("Failed to load payment SDK. Check your connection and try again.");
                return;
            }

            const res = await fetch("/api/payment/order", { method: "POST" });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message ?? "Could not create order. Please try again.");
                return;
            }

            const options: RazorpayOptions = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                order_id: data.orderId,
                name: "Syntax Seeder",
                description: "Pro Tier — Lifetime Access",
                handler: () => {
                    // Payment succeeded — webhook upgrades the tier server-side.
                    // We optimistically show success here.
                    setSuccess(true);
                },
                prefill: { name: userName, email: userEmail },
                theme: { color: "#6366f1" },
                modal: {
                    ondismiss: () => {
                        setLoading(false);
                    },
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (success) {
        return (
            <div className={Styles.success}>
                <p>Payment successful! Your account has been upgraded to Pro.</p>
                <p className={Styles.note}>Refresh the page to see your new access.</p>
            </div>
        );
    }

    return (
        <div className={Styles.wrapper}>
            <button
                className={Styles.btn}
                onClick={handleUpgrade}
                disabled={loading}
            >
                {loading ? "Processing…" : "Upgrade to Pro — ₹499"}
            </button>
            {error && <p className={Styles.error}>{error}</p>}
        </div>
    );
}
