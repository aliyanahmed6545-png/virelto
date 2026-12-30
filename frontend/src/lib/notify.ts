import "server-only";
import { Resend } from "resend";
import type { VisitorRequest } from "./validation/requests";

const TITLES: Record<VisitorRequest["kind"], string> = {
  contact: "New inquiry",
  demo: "New demo request",
  chat: "New chatbot request",
};

/** Tells the team about a saved request. Without the settings in .env.local it does nothing. */
export async function notifyTeam({ kind, data }: VisitorRequest, page: string): Promise<void> {
  const { RESEND_API_KEY, NOTIFY_EMAIL, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !NOTIFY_EMAIL) return;

  const email = "email" in data ? data.email : data.contact.includes("@") ? data.contact : undefined;
  const lines = Object.entries(data).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);

  // The request is already saved, so a problem here is only written to the server log.
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: EMAIL_FROM || "VIRELTO website <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: `${TITLES[kind]} from ${data.name.replace(/\s+/g, " ")}`,
      text: [...lines, "", `Sent from the page ${page}`].join("\n"),
    });
    if (error) console.error("The notification email was not sent:", error.name);
  } catch (error) {
    console.error("The notification email was not sent:", error instanceof Error ? error.name : "unknown error");
  }
}
