"use server";

import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { clearAttempts, countAttempt } from "@backend/rate-limit";
import { getAuth } from "@/lib/auth/session";
import { canSendEmail } from "@/lib/email";
import { sameTime } from "@/lib/same-time";
import { emailSchema, resetSchema } from "@/lib/validation/login";
import { visitorAddress } from "@/lib/visitor-address";

export interface CodeState {
  /** The address the code was asked for. Empty while the visitor still has to type it. */
  email: string;
  error: string;
  /** How many codes were asked for on this page. */
  round: number;
}

const ONE_DAY = 24 * 60 * 60 * 1000;
const TOO_MANY = "Too many tries. Please wait ten minutes and try again.";
const UNAVAILABLE = "This is not possible right now. Please try again in a moment.";
const WRONG_CODE = "The code is not correct or no longer works. Check it, or ask for a new code.";

/** Step 1: asks for a code. The answer is the same for every address. */
export async function requestCode({ round }: CodeState, form: FormData): Promise<CodeState> {
  const fail = (error: string): CodeState => ({ email: "", error, round });
  const checked = emailSchema.safeParse(form.get("email"));
  if (!checked.success) return fail("Check the email address.");
  if (!canSendEmail()) return fail("Sending codes by email is not set up yet. Please ask your developer.");
  const email = checked.data;

  try {
    if (!(await countAttempt(`reset:${await visitorAddress()}`, 5))) return fail(TOO_MANY);
  } catch {
    return fail(UNAVAILABLE);
  }

  // Runs after the answer, so the time it takes does not show whether the address belongs to the admin.
  after(async () => {
    try {
      // A few codes a day for one address: too few for guessing, and no flood of emails.
      if (!(await countAttempt(`reset-email:${email}`, 10, ONE_DAY))) return;
      const { api } = await getAuth();
      await api.requestPasswordResetEmailOTP({ body: { email } });
    } catch (error) {
      console.error("A reset code was not made:", error instanceof Error ? error.name : "unknown error");
    }
  });
  return { email, error: "", round: round + 1 };
}

/** Step 2: checks the code and saves the new password. Every open login ends. It answers with an error text. */
export async function resetPassword(_: string, form: FormData): Promise<string> {
  const started = Date.now();

  const checked = resetSchema.safeParse(Object.fromEntries(form));
  if (!checked.success) return checked.error.issues[0].message;
  const { email, code, password } = checked.data;

  try {
    const address = await visitorAddress();
    if (!(await countAttempt(`reset-code:${address}`, 10))) return TOO_MANY;

    const { api } = await getAuth();
    await api.resetPasswordEmailOTP({ body: { email, otp: code, password } });
    await clearAttempts(`login:${address}`, `login:${email}`);
  } catch (error) {
    if (error instanceof APIError && error.statusCode < 500) {
      await sameTime(started);
      return WRONG_CODE;
    }
    console.error("The password was not changed:", error instanceof Error ? error.name : "unknown error");
    return UNAVAILABLE;
  }
  redirect("/admin/login?changed=1");
}
