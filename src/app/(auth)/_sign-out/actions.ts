"use server"

import { logoutAllSessions, logoutSession } from "@/actions/auth/logout";
import { signOut } from "@/auth";
import { clearAuthCookies } from "@/lib/auth/cookies";
import { verifyAccessToken } from "@/lib/auth/token";
import { cookies } from "next/headers"


export async function logoutAction() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("sessionId")?.value;

    if (sessionId) {
        await logoutSession(sessionId);
    }

    clearAuthCookies(cookieStore);

    await signOut({ redirect: false });

    return { success: true };

}
export async function logoutAllDevicesAction() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
 
  if (accessToken) {
    const payload = await verifyAccessToken(accessToken);
    if (payload) {
      await logoutAllSessions(payload.sub as string);
    }
  }
 
  clearAuthCookies(cookieStore);
  await signOut({ redirect: false });
 
  return { success: true };
}
