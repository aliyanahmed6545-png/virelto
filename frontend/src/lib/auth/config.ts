import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { connectToDatabase } from "@backend/connect";
import { siteUrl } from "@/lib/metadata";
import { MAX_PASSWORD, MIN_PASSWORD } from "@/lib/validation/login";

/**
 * The login system for the one admin. Better Auth stores the password as a scrypt hash,
 * never as text. There is no public address for it: only our own server code can call it.
 */
export async function createAuth({ allowSignUp = false } = {}) {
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
      // Only the command "npm run admin:create" may make a user.
      disableSignUp: !allowSignUp,
      minPasswordLength: MIN_PASSWORD,
      maxPasswordLength: MAX_PASSWORD,
    },
    advanced: {
      cookiePrefix: "virelto",
      // On the live site the cookie travels over https only.
      useSecureCookies: process.env.NODE_ENV === "production",
    },
    plugins: [nextCookies()], // Must be the last plugin.
  });
}
