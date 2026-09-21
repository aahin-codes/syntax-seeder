import { Schema, model, models } from "mongoose";

// Tracks every Razorpay order and its payment outcome.
// The razorpayPaymentId unique index is the idempotency key for webhook events.
const paymentSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        razorpayOrderId: { type: String, required: true, unique: true },
        razorpayPaymentId: { type: String, unique: true, sparse: true },
        razorpaySignature: { type: String },
        amount: { type: Number, required: true }, // in paise
        currency: { type: String, required: true, default: "INR" },
        tier: { type: String, required: true, default: "pro" },
        status: {
            type: String,
            enum: ["created", "paid", "failed"],
            default: "created",
        },
    },
    { timestamps: true }
);

const paymentModel = models.Payment || model("Payment", paymentSchema);

export default paymentModel;
