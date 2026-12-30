import { Schema } from "@/lib/mongoose";
import { defineModel } from "./shared";

interface RateLimitFields {
  /** A coded visitor address and a time window. The real address is not kept. */
  _id: string;
  count: number;
  expiresAt: Date;
}

/** Counts how many requests one visitor sent in a short time. */
const schema = new Schema<RateLimitFields>({
  _id: { type: String, required: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true },
});
// MongoDB deletes each entry by itself soon after its expiresAt time.
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit = defineModel("RateLimit", schema);
