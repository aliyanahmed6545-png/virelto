"use server";

import { after } from "next/server";
import { countAttempt } from "@backend/rate-limit";
import { saveRequest } from "@backend/requests";
import { notifyTeam } from "@/lib/notify";
import { submissionSchema, type Submission, type SubmitResult } from "@/lib/validation/requests";
import { visitorAddress } from "@/lib/visitor-address";

/** Nobody fills in a form this fast, but a spam program does. */
const MIN_FILL_MS = 2500;
/** Requests from one connection in ten minutes. */
const MAX_REQUESTS = 5;

/**
 * Receives the contact form, the demo form and the chatbot. The browser has checked the data
 * already, but anyone can call this address directly, so everything is checked again here.
 * It answers "saved" only after the database has confirmed it.
 */
export async function submitRequest(submission: Submission): Promise<SubmitResult> {
  const checked = submissionSchema.safeParse(submission);
  if (!checked.success) return "failed";
  const { request, page, trap, filledInMs } = checked.data;
  if (trap || filledInMs < MIN_FILL_MS) return "failed";

  try {
    if (!(await countAttempt(`request:${await visitorAddress()}`, MAX_REQUESTS))) return "too-many";
    await saveRequest(request, page);
  } catch (error) {
    // Only the kind of error: the full text could contain the visitor's details.
    console.error("A request was not saved:", error instanceof Error ? error.name : "unknown error");
    return "failed";
  }

  // Runs after the visitor has the answer, so a slow email service does not keep them waiting.
  after(() => notifyTeam(request, page));
  return "saved";
}
