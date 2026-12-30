import { createHmac } from "node:crypto";
import { connectToDatabase } from "./connect";
import { RateLimit } from "./models";

const WINDOW_MS = 10 * 60 * 1000;

const currentWindow = () => Math.floor(Date.now() / WINDOW_MS);

/** The secret in the code stops anyone from working out the address again. */
function entryId(who: string) {
  const code = createHmac("sha256", process.env.MONGODB_URI ?? "").update(who).digest("hex").slice(0, 32);
  return `${code}:${currentWindow()}`;
}

/**
 * Counts one try and answers whether it is still allowed in these ten minutes. The count is in
 * MongoDB, because on Vercel each visitor can reach a different copy of the website and copies
 * share no memory.
 */
export async function countAttempt(who: string, max: number): Promise<boolean> {
  await connectToDatabase();
  const entry = await RateLimit.findOneAndUpdate(
    { _id: entryId(who) },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((currentWindow() + 1) * WINDOW_MS) } },
    { upsert: true, returnDocument: "after" },
  );
  return entry.count <= max;
}

export async function clearAttempts(...who: string[]): Promise<void> {
  await RateLimit.deleteMany({ _id: { $in: who.map(entryId) } });
}
