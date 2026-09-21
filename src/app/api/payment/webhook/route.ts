import connectMongo from "@/lib/db/dbConnect";
import { apiSuccess, AppError, withApiHandler } from "@/lib/error";
import logger from "@/lib/logger";
import paymentModel from "@/models/payment";
import userModel from "@/models/user";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

// Razorpay signs every webhook payload with HMAC-SHA256.
// We must verify this before trusting anything in the body.
function verifyWebhookSignature(rawBody: string, signature: string, secret: string): boolean {
    const expected = crypto
        .createHmac("sha256", secret)
        .update(rawBody)
        .digest("hex");
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}
export const POST = withApiHandler( async (request, {params}) => {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {

        throw new AppError(500,"Webhook secret not configured");
        // return NextResponse.json({ message: "Webhook secret not configured" }, { status: 500 });
    }

    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature") ?? "";

    if (!verifyWebhookSignature(rawBody, signature, webhookSecret)) {
        throw new AppError(400,"Invalid signature");
        // return NextResponse.json({ message: "Invalid signature" }, { status: 400 });
    }

    let event: Record<string, unknown>;
    try {
        event = JSON.parse(rawBody);
    } catch {
        throw new AppError(400,"Invalid JSON");
        // return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
    }

    const eventType = event.event as string;

    if (eventType === "payment.captured") {
        const paymentEntity = (event.payload as any)?.payment?.entity;
        if (!paymentEntity) {
            throw new AppError(400,"Malformed payload");
            // return NextResponse.json({ message: "Malformed payload" }, { status: 400 });
        }

        const { id: razorpayPaymentId, order_id: razorpayOrderId } = paymentEntity;

        await connectMongo();

        // Idempotency: if we've already processed this payment, skip silently.
        const existing = await paymentModel.findOne({ razorpayPaymentId }).lean();
        // if (existing) {
        //     throw new AppError(200,"Already processed");
        //     // return NextResponse.json({ message: "Already processed" }, { status: 200 });
        // }

        // Idempotency skip
if (existing) {
  logger.info({
    event: "payment.webhook.duplicate",
    razorpayPaymentId,
  }, "Webhook already processed — skipping");
  return apiSuccess({ message: "Already processed" }); // not an AppError — this is a valid 200
}

        const payment = await paymentModel.findOneAndUpdate(
            { razorpayOrderId, status: "created" },
            {
                razorpayPaymentId,
                status: "paid",
            },
            { new: true }
        );

        if (!payment) {
            // Order not found or already in a terminal state — safe to ignore.
            throw new AppError(200,"Order not found or already handled");
            // return NextResponse.json({ message: "Order not found or already handled" }, { status: 200 });
        }

        await userModel.findByIdAndUpdate(payment.userId, { tier: "pro" });
        logger.info({
  event: "payment.webhook.upgraded",
  userId: payment.userId.toString(),
  razorpayPaymentId,
  razorpayOrderId,
}, "User upgraded to pro");
    }

    if (eventType === "payment.failed") {
        const paymentEntity = (event.payload as any)?.payment?.entity;
        const razorpayOrderId = paymentEntity?.order_id;
        logger.warn({
  event: "payment.webhook.failed",
  razorpayOrderId,
}, "Payment failed — order marked as failed");

        if (razorpayOrderId) {
            await connectMongo();
            await paymentModel.findOneAndUpdate(
                { razorpayOrderId, status: "created" },
                { status: "failed" }
            );
        }
    }

    return apiSuccess({message: "OK"})
    // return NextResponse.json({ message: "OK" }, { status: 200 });
})
// export async function POST(request: NextRequest) {
    
// }
