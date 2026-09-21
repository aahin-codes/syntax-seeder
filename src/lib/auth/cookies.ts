interface CookieStore {
  set(name: string, value: string, options?: Record<string, unknown>): void;
  delete(name: string): void;
}

export function setAuthCookies(cookieStore: CookieStore, {
  accessToken,
  refreshToken, sessionId,
}: { accessToken: string, refreshToken: string, sessionId: string }) {

  cookieStore.set("accessToken", accessToken,{
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 15 * 60, // 15 minutes
    path: "/",
  })

  cookieStore.set("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 8 * 60 * 60, // 8 hours
    path: "/",
  });
  cookieStore.set("sessionId", sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 8 * 60 * 60, // 8 hours
    path: "/",
  });

}

export function clearAuthCookies(cookieStore: CookieStore){
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");
  cookieStore.delete("sessionId");
}