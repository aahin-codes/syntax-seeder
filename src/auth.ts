import { cookies } from "next/headers";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import connectMongo from "./lib/db/dbConnect";
import userModel from "./models/user";
import sessionModel from "./models/session";
import { setAuthCookies } from "./lib/auth/cookies";
import { createAccessToken, createRefreshToken } from "./lib/auth/token";
import { hashToken } from "./lib/auth/hash";
import { REFRESH_TOKEN_TTL_MS } from "./lib/auth/config";



export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      authorization: {
        params: {
          prompt: "select_account",
        }
      }
    })
  ],
  callbacks: {
    /**
     * This runs the moment Google confirms who the user is.
     * This is our BRIDGE: find/create the user in our own DB,
     * then issue OUR OWN tokens/cookies — same system as credentials login.
     */
    async signIn({ user, account }) {
      if (account?.provider !== "google") return true;
      if (!user.email) return false; // safety check, Google always gives email normally

      await connectMongo();

      // find existing user by email, or create a new one for first-time OAuth login
      let dbUser = await userModel.findOne({ email: user.email.toLowerCase() });

      if (!dbUser) {
        // derive a simple username from email; you may want a nicer generator later
        const usernameBase = user.email.split("@")[0].toLowerCase();
        dbUser = await userModel.create({
          username: usernameBase,
          email: user.email.toLowerCase(),
          password: null, // OAuth users have no password
          tier: "free",
          authProvider: "google",
        });
      }

      const userId = dbUser._id.toString();
      const tier = (dbUser.tier as "free" | "pro") ?? "free";

      const accessToken = await createAccessToken(userId, tier);
      const refreshToken = await createRefreshToken(userId);
      const refreshHashToken = await hashToken(refreshToken);

      const session = await sessionModel.create({
        userId,
        refreshHashToken,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
        lastUsedAt: new Date(),
      });

      const cookieStore = await cookies();
      setAuthCookies(cookieStore, {
        accessToken,
        refreshToken,
        sessionId: session._id.toString(),
      });

      return true; // allow NextAuth's own flow to complete (redirect etc.)
    },
    async redirect({ baseUrl }) {

      return baseUrl + "/";
    }
  },
});
