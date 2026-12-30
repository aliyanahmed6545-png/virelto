import { Schema } from "@/lib/mongoose";
import type { Feature as FeatureFields, FeatureGroup } from "@/types/content";
import { catalogFields, defineModel, withDates, type Publishable } from "./shared";

const GROUPS: FeatureGroup[] = ["Dialing", "Agents", "Records", "Compliance"];

const schema = new Schema<FeatureFields & Publishable>(
  { ...catalogFields, group: { type: String, enum: GROUPS, required: true } },
  withDates,
);
schema.index({ status: 1, order: 1 });

export const Feature = defineModel("Feature", schema);
