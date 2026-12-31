import { createHmac } from "node:crypto";
import { connectToDatabase } from "./connect";
import { RateLimit } from "./models";

const TEN_MINUTES = 10 * 60 * 1000;

/** The secret in the code stops anyone from working out the address again. */
const entryId = (who: string) =>
  createHmac("sha256", process.env.MONGODB_URI ?? "").update(who).digest("hex").slice(0, 32);

/**
 * Counts one try and answers whether it is still allowed. The period, normally ten minutes,
 * starts at the first try. The count is in MongoDB, because on Vercel each visitor can reach a
 * different copy of the website and copies share no memory.
 */
export async function countAttempt(who: string, max: number, period = TEN_MINUTES): Promise<boolean> {
  await connectToDatabase();
  const now = new Date();
  const running = { $gt: ["$expiresAt", now] };
  // One step in the database, so tries at the same moment are all counted.
  const entry = await RateLimit.findOneAndUpdate(
    { _id: entryId(who) },
    [{
      $set: {
        count: { $cond: [running, { $add: ["$count", 1] }, 1] },
        expiresAt: { $cond: [running, "$expiresAt", new Date(now.getTime() + period)] },
      },
    }],
    { upsert: true, returnDocument: "after", updatePipeline: true },
  );
  return entry.count <= max;
}

/** Forgets the tries so far. */
export async function clearAttempts(...who: string[]): Promise<void> {
  await RateLimit.deleteMany({ _id: { $in: who.map(entryId) } });
}
