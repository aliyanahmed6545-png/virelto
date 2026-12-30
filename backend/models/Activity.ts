import { Schema, type Types } from "@/lib/mongoose";
import type { RequestKind } from "@/types/admin";
import { defineModel, requiredText } from "./shared";

interface ActivityFields {
  kind: RequestKind;
  /** The request it is about. Empty for an export of a whole list. */
  request: Types.ObjectId | null;
  /** The name of the admin. */
  by: string;
  /** What was done. Never write details of a visitor here: this line stays after a request is deleted. */
  what: string;
  at: Date;
}

/** Who changed what, and when. */
const schema = new Schema<ActivityFields>({
  kind: { type: String, enum: ["inquiry", "demo"], required: true },
  request: { type: Schema.Types.ObjectId, default: null },
  by: requiredText,
  what: requiredText,
  at: { type: Date, default: Date.now, required: true },
});
schema.index({ request: 1, at: -1 });
schema.index({ at: -1 });

export const Activity = defineModel("Activity", schema, "activities");
