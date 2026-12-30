import mongoose, { Schema, type Model } from "@/lib/mongoose";
import { REQUEST_STATUSES, type RequestStatus } from "@/types/admin";
import type { CatalogItem, Sample } from "@/types/content";

export const PUBLISH_STATUSES = ["Draft", "Published"] as const;

/** Fields the database adds to everything an admin can publish. */
export interface Publishable {
  status: (typeof PUBLISH_STATUSES)[number];
  /** 1 is shown first. */
  order: number;
}

/** Adds createdAt and updatedAt to a model. Mongoose keeps them up to date. */
export const withDates = { timestamps: true } as const;

export const requiredText = { type: String, required: true, trim: true } as const;
export const optionalText = { type: String, default: "", trim: true } as const;

/** Lower case words joined by hyphens, for example "auto-dialer". No two items can share one. */
export const slugField = {
  ...requiredText,
  unique: true,
  match: [/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lower case letters, numbers and hyphens."] as [RegExp, string],
};

export const publishFields = {
  status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", required: true },
  order: { type: Number, default: 0 },
} as const;

const SAMPLE_TYPES: Sample["type"][] = ["board", "phone", "list", "record", "chart", "recording", "conversation"];

/** Fields shared by products, features, solutions, services and industries. */
export const catalogFields = {
  slug: slugField,
  icon: requiredText,
  name: requiredText,
  description: requiredText,
  points: [String],
  // Each kind of sample screen has other fields, so Mongoose stores it as it is.
  sample: {
    type: Schema.Types.Mixed,
    required: true,
    validate: {
      validator: (sample: Partial<Sample> | null) => SAMPLE_TYPES.some((type) => type === sample?.type),
      message: "Unknown kind of sample screen.",
    },
  },
  related: [String],
  ...publishFields,
};

/** What the admin adds to an inquiry or a demo request. */
export interface RequestAdminFields {
  status: RequestStatus;
  /** Only the admin sees them. */
  notes: string;
  archived: boolean;
}

export const requestAdminFields = {
  status: { type: String, enum: REQUEST_STATUSES, default: "New", required: true },
  notes: optionalText,
  archived: { type: Boolean, default: false },
} as const;

/** A model for items that have only the shared catalog fields. */
export function catalogSchema() {
  const schema = new Schema<CatalogItem & Publishable>(catalogFields, withDates);
  schema.index({ status: 1, order: 1 });
  return schema;
}

/** Mongoose refuses to create the same model twice, so after a reload the first one is used. */
export function defineModel<T>(name: string, schema: Schema<T>, collection?: string): Model<T> {
  return (mongoose.models[name] as Model<T> | undefined) ?? mongoose.model<T>(name, schema, collection);
}
