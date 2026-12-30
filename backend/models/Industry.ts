import { Schema } from "@/lib/mongoose";
import type { Industry as IndustryFields } from "@/types/content";
import { catalogFields, defineModel, optionalText, withDates, type Publishable } from "./shared";

const schema = new Schema<IndustryFields & Publishable>(
  { ...catalogFields, callTitle: optionalText, suggestedProduct: optionalText },
  withDates,
);
schema.index({ status: 1, order: 1 });

export const Industry = defineModel("Industry", schema);
