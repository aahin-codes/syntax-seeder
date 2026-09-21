import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import { apiSuccess, AppError, withApiHandler } from "@/lib/error";
import logger from "@/lib/logger";
import { checkRateLimit } from "@/lib/rateLimit";
import razorpay from "@/lib/razorpay";
import paymentModel from "@/models/payment";
import userModel from "@/models/user";
import { cookies } from "next/headers";

const PRO_PRICE_PAISE = 49900; // ₹499 in paise

export const POST = withApiHandler( async (req, {params}) => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;

    if (!payload) {
        throw new AppError(401, "Login required");
        // return NextResponse.json({ message: "Login required" }, { status: 401 });
    }

    const key = `payment:${payload.sub}`;
    const limit = checkRateLimit(key, 2, 60 * 1000); // 2 attempts per minute per user

    if (!limit.allowed) {
        throw new AppError(429, "Too many requests. Please wait before trying again.");
    }
    await connectMongo();

    const user = await userModel.findById(payload.sub).select("tier").lean();
    if (!user) {
        throw new AppError(404, "User not found");
        // return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    if (user.tier === "pro") {
        throw new AppError(400, "Already on pro tier");
        // return NextResponse.json({ message: "Already on pro tier" }, { status: 400 });
    }

    const order = await razorpay.orders.create({
        amount: PRO_PRICE_PAISE,
        currency: "INR",
        receipt: `receipt_${payload.sub}_${Date.now()}`,
    });
    

    await paymentModel.create({
        userId: payload.sub,
        razorpayOrderId: order.id,
        amount: PRO_PRICE_PAISE,
        currency: "INR",
        tier: "pro",
        status: "created",
    });
    logger.info({
  event: "payment.order.created",
  userId: payload.sub,
  razorpayOrderId: order.id,
  amount: PRO_PRICE_PAISE,
}, "Razorpay order created");

    
    return apiSuccess({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
    // return NextResponse.json({
    //     orderId: order.id,
    //     amount: order.amount,
    //     currency: order.currency,
    //     keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    // });
})
// export async function POST() {
    
// }
