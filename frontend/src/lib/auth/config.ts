import { createHmac } from "node:crypto";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins/email-otp";
import { connectToDatabase } from "@backend/connect";
import { siteUrl } from "@/lib/site-url";
import { MAX_PASSWORD, MIN_PASSWORD } from "@/lib/validation/login";

interface AuthOptions {
  /** Only the command "npm run admin:create" sets this. */
  allowSignUp?: boolean;
  sendResetCode?: (email: string, code: string) => Promise<unknown>;
}

/**
 * The login system for the one admin. Better Auth stores the password as a scrypt hash,
 * never as text. There is no public address for it: only our own server code can call it.
 */
export async function createAuth({ allowSignUp = false, sendResetCode }: AuthOptions = {}) {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) throw new Error("BETTER_AUTH_SECRET is missing. Add it to frontend/.env.local.");

  const { connection } = await connectToDatabase();
  const client = connection.getClient();

  return betterAuth({
    secret,
    baseURL: siteUrl,
    database: mongodbAdapter(client.db(connection.name), { client }),
    user: { modelName: "adminusers" },
    account: { modelName: "adminaccounts" },
    session: {
      modelName: "adminsessions",
      expiresIn: 60 * 60 * 12, // Log in again after 12 hours.
      disableSessionRefresh: true,
    },
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      disableSignUp: !allowSignUp,
      minPasswordLength: MIN_PASSWORD,
      maxPasswordLength: MAX_PASSWORD,
      revokeSessionsOnPasswordReset: true,
    },
    advanced: {
      cookiePrefix: "virelto",
      // On the live site the cookie travels over https only.
      useSecureCookies: process.env.NODE_ENV === "production",
    },
    plugins: [
      // The code for a forgotten password.
      emailOTP({
        otpLength: 6,
        expiresIn: 10 * 60,
        allowedAttempts: 3,
        disableSignUp: true,
        // A plain hash of six digits is easy to work out, so the secret is mixed in.
        storeOTP: { hash: async (code) => createHmac("sha256", secret).update(code).digest("hex") },
        sendVerificationOTP: async ({ email, otp, type }) => {
          if (type === "forget-password") await sendResetCode?.(email, otp);
        },
      }),
      nextCookies(), // Must be the last plugin.
    ],
  });
}
