import "server-only";
import { canSendEmail, sendEmail } from "./email";
import type { VisitorRequest } from "./validation/requests";

const TITLES: Record<VisitorRequest["kind"], string> = {
  contact: "New inquiry",
  demo: "New demo request",
  chat: "New chatbot request",
};

/** Tells the team about a request that is already saved. Without the email settings it does nothing. */
export async function notifyTeam({ kind, data }: VisitorRequest, page: string): Promise<void> {
  const to = process.env.NOTIFY_EMAIL;
  if (!to || !canSendEmail()) return;

  const lines = Object.entries(data).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  await sendEmail({
    to,
    replyTo: "email" in data ? data.email : data.contact.includes("@") ? data.contact : undefined,
    subject: `${TITLES[kind]} from ${data.name.replace(/\s+/g, " ")}`,
    text: [...lines, "", `Sent from the page ${page}`].join("\n"),
  });
}
