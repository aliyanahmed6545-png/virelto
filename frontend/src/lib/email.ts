import "server-only";
import { Resend } from "resend";

export const canSendEmail = () => Boolean(process.env.RESEND_API_KEY);

interface Email {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

/** Sends one email and answers whether Resend accepted it. A problem goes to the server log. */
export async function sendEmail(email: Email): Promise<boolean> {
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.EMAIL_FROM || "VIRELTO website <onboarding@resend.dev>",
      ...email,
    });
    if (error) console.error("An email was not sent:", error.name);
    return !error;
  } catch (error) {
    console.error("An email was not sent:", error instanceof Error ? error.name : "unknown error");
    return false;
  }
}
