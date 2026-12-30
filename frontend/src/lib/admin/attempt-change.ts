import "server-only";
import { AdminProblem } from "@backend/admin-problem";
import { getAdmin } from "@/lib/auth/session";
import type { ActionResult } from "@/types/admin";

const LOGIN_ENDED = "Nothing was saved, because your login has ended. Log in again in a new tab, then try once more here.";
const NOT_SAVED = "Nothing was saved, because the database did not answer. Please try again in a moment.";

/** For data that our own screens never send. */
export const WRONG_DATA = "Nothing was saved. Reload the page and try again.";

/**
 * Every admin action that changes something runs inside this. It checks the login first,
 * then does the work, and turns every problem into a clear message.
 * There is one admin, who may change everything, so being logged in is the permission.
 */
export async function attemptChange(work: (adminName: string) => Promise<void>): Promise<ActionResult> {
  try {
    const admin = await getAdmin();
    if (!admin) return { ok: false, message: LOGIN_ENDED };
    await work(admin.name || "Admin");
    return { ok: true };
  } catch (error) {
    if (error instanceof AdminProblem) {
      return { ok: false, message: error.message, ...(error.field && { errors: { [error.field]: error.message } }) };
    }
    // Only the kind of error: the full text could contain the details of a visitor.
    console.error("An admin change was not saved:", error instanceof Error ? error.name : "unknown error");
    return { ok: false, message: NOT_SAVED };
  }
}
