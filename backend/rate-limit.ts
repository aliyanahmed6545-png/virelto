import { createHmac } from "node:crypto";
import { connectToDatabase } from "./connect";
import { RateLimit } from "./models";

const TEN_MINUTES = 10 * 60 * 1000;

/** The secret in the code stops anyone from working out the address again. */
function entryId(who: string, window: number) {
  const code = createHmac("sha256", process.env.MONGODB_URI ?? "").update(who).digest("hex").slice(0, 32);
  return `${code}:${window}`;
}

/**
 * Counts one try and answers whether it is still allowed in this period, normally ten
 * minutes. The count is in MongoDB, because on Vercel each visitor can reach a different copy of
 * the website and copies share no memory.
 */
export async function countAttempt(who: string, max: number, period = TEN_MINUTES): Promise<boolean> {
  await connectToDatabase();
  const window = Math.floor(Date.now() / period);
  const entry = await RateLimit.findOneAndUpdate(
    { _id: entryId(who, window) },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((window + 1) * period) } },
    { upsert: true, returnDocument: "after" },
  );
  return entry.count <= max;
}

/** Forgets the tries of the last ten minutes. */
export async function clearAttempts(...who: string[]): Promise<void> {
  const window = Math.floor(Date.now() / TEN_MINUTES);
  await RateLimit.deleteMany({ _id: { $in: who.map((name) => entryId(name, window)) } });
}
