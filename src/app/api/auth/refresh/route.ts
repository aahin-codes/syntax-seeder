import { refreshSession } from "@/actions/auth/refresh";
import { apiSuccess, AppError, withApiHandler } from "@/lib/error";
import mongoose from "mongoose";

export const POST = withApiHandler(async (req) => {
    const body = await req.json();
    const { sessionId, refreshToken } = body;

    if (!sessionId || !refreshToken) {
        throw new AppError(400, "Inactive session");
        // return NextResponse.json({ active: false }, { status: 400 })
    }
    if (typeof sessionId !== "string" || typeof refreshToken !== "string") {
        throw new AppError(400, "Invalid input types");
    }

    // prevent Mongoose CastError from malformed IDs
    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
        throw new AppError(400, "Invalid sessionId");
    }
    const result = await refreshSession(sessionId, refreshToken);
    if ("reason" in result) {
        throw new AppError(401, result.reason);
    }
    return apiSuccess({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        sessionId: result.sessionId,
    })
    // return NextResponse.json(result)
})
// export async function POST(request: NextRequest){
//     const { sessionId, refreshToken} = await request.json();

//     if(!sessionId || !refreshToken){
//         return NextResponse.json({active:false},{status:400})
//     }
//     const result = await refreshSession(sessionId, refreshToken);
//     return NextResponse.json(result)
// }