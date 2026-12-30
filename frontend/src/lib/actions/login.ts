"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { clearAttempts, countAttempt } from "@backend/rate-limit";
import { getAuth } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validation/login";
import { visitorAddress } from "@/lib/visitor-address";

export interface LoginState {
  error: string;
  email: string;
}

// The same text for a wrong email and a wrong password, so nobody can find out which emails exist.
const WRONG = "The email or the password is not correct.";
const TOO_MANY = "Too many tries. Please wait ten minutes and try again.";
const UNAVAILABLE = "Login is not possible right now. Please try again in a moment.";

/** Every failed login takes this long. A faster answer for unknown emails would give them away. */
const FAILED_LOGIN_MS = 1200;

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const started = Date.now();
  const typed = form.get("email");
  const fail = (error: string): LoginState => ({ error, email: typeof typed === "string" ? typed.slice(0, 200) : "" });

  const wrong = async () => {
    await new Promise((resolve) => setTimeout(resolve, FAILED_LOGIN_MS - (Date.now() - started)));
    return fail(WRONG);
  };

  const checked = loginSchema.safeParse({ email: typed, password: form.get("password") });
  if (!checked.success) return wrong();

  try {
    // 5 tries from one connection, and 50 for one email address from everywhere together.
    const byAddress = `login:${await visitorAddress()}`;
    const byEmail = `login:${checked.data.email}`;
    const allowed = await Promise.all([countAttempt(byAddress, 5), countAttempt(byEmail, 50)]);
    if (allowed.includes(false)) return fail(TOO_MANY);

    const { api } = await getAuth();
    await api.signInEmail({ body: checked.data, headers: await headers() });
    await clearAttempts(byAddress, byEmail);
  } catch (error) {
    if (error instanceof APIError && error.statusCode === 401) return await wrong();
    console.error("Login failed:", error instanceof Error ? error.name : "unknown error");
    return fail(UNAVAILABLE);
  }
  redirect("/admin");
}

/** Deletes the session in the database as well, so a copied cookie stops working too. */
export async function logout() {
  const { api } = await getAuth();
  await api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
