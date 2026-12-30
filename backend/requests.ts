import { createHmac } from "node:crypto";
import type { VisitorRequest } from "@/lib/validation/requests";
import { connectToDatabase } from "./connect";
import { DemoRequest, Inquiry, RateLimit } from "./models";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/**
 * True while the visitor is under the limit. The count is in MongoDB, because on Vercel
 * each visitor can reach a different copy of the website and copies share no memory.
 */
export async function isUnderLimit(address: string): Promise<boolean> {
  await connectToDatabase();
  const window = Math.floor(Date.now() / WINDOW_MS);
  // The secret in the code stops anyone from working out the address again.
  const visitor = createHmac("sha256", process.env.MONGODB_URI ?? "").update(address).digest("hex").slice(0, 32);
  const entry = await RateLimit.findOneAndUpdate(
    { _id: `${visitor}:${window}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((window + 1) * WINDOW_MS) } },
    { upsert: true, returnDocument: "after" },
  );
  return entry.count <= MAX_PER_WINDOW;
}

/** Saves a request that has already been checked. It throws when saving fails. */
export async function saveRequest(request: VisitorRequest, page: string): Promise<void> {
  await connectToDatabase();
  switch (request.kind) {
    case "contact":
      await Inquiry.create({ ...request.data, source: "website", page });
      return;
    case "demo":
      await DemoRequest.create({ ...request.data, page });
      return;
    case "chat": {
      const { name, contact, product, message } = request.data;
      await Inquiry.create({
        name,
        ...(contact.includes("@") ? { email: contact } : { phone: contact }),
        subject: product ? `Interested in ${product}` : "Chat request",
        message,
        source: "chatbot",
        page,
      });
    }
  }
}
