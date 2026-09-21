import { verifyAccessToken } from "@/lib/auth/token";
import connectMongo from "@/lib/db/dbConnect";
import userModel from "@/models/user";
import { cookies } from "next/headers";
import { withApiHandler, AppError, apiSuccess } from "@/lib/error";

export const GET = withApiHandler( async () => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const payload = accessToken ? await verifyAccessToken(accessToken) : null;

    if (!payload) {
       throw new AppError(401, "Unauthorized");

        // return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        
    }

    await connectMongo();
    const user = await userModel
        .findById(payload.sub)
        .select("username email tier")
        .lean();

    if (!user) {
        throw new AppError(404, "User not found");
        // return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return apiSuccess({ user });  
})
