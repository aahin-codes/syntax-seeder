import { NextRequest, NextResponse } from "next/server";
import { verifyAccessToken } from "./lib/auth/token";
import { ACCESS_TOKEN_TTL_SECONDS, REFRESH_TOKEN_TTL_SECONDS } from "./lib/auth/config";



const authRoutes = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];
const isProd = process.env.NODE_ENV === "production";
function cookieOptions(maxAge: number) {
    return {
        httpOnly: true,
        secure: isProd,
        sameSite: "lax" as const,
        maxAge,
        path: "/",
    };
}
function unauthorized(request: NextRequest, isApiRoute: boolean) {
    const response = isApiRoute
        ? NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        : NextResponse.redirect(new URL("/sign-in", request.url));

    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    response.cookies.delete("sessionId");
    return response;
}

export async function middleware(request: NextRequest) {

    const { pathname } = request.nextUrl

    if (pathname.startsWith("/api/auth")) {
        return NextResponse.next();
    }

    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
    const isApiRoute = pathname.startsWith("/api/");

    const accessToken = request.cookies.get("accessToken")?.value;
    const refreshToken = request.cookies.get("refreshToken")?.value;
    const sessionId = request.cookies.get("sessionId")?.value;

    const payload = accessToken ? await verifyAccessToken(accessToken) : null;

    // already logged in, don't let them see sign-in/sign-up again
    if (isAuthRoute) {
        if (payload) {
            return NextResponse.redirect(new URL("/", request.url));
        }
        return NextResponse.next();
    }

    if (payload) {
        return NextResponse.next();
    }

    if (refreshToken && sessionId) {
        try {
            const res = await fetch(new URL("/api/auth/refresh", request.url), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sessionId, refreshToken }),
            });
            if (res.ok) {
                const result = await res.json();
                // console.log(result);

                if (result.success) {
                    const response = NextResponse.next();

                    response.cookies.set("accessToken", result.data.accessToken, cookieOptions(ACCESS_TOKEN_TTL_SECONDS));
                    response.cookies.set("refreshToken", result.data.refreshToken, cookieOptions(REFRESH_TOKEN_TTL_SECONDS));
                    response.cookies.set("sessionId", result.data.sessionId, cookieOptions(REFRESH_TOKEN_TTL_SECONDS));

                    return response;
                }
            }
        } catch (err) {
            console.error("Refresh flow failed:", err);
        }
    }
    return unauthorized(request, isApiRoute);

}


export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};