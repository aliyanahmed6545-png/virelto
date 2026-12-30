import { Schema } from "@/lib/mongoose";
import type { Integration as IntegrationFields } from "@/types/content";
import { defineModel, optionalText, publishFields, requiredText, slugField, withDates, type Publishable } from "./shared";

/** Only CRMs and tools the client has confirmed. */
const schema = new Schema<IntegrationFields & Publishable>(
  {
    slug: slugField,
    name: requiredText,
    category: requiredText,
    description: optionalText,
    logo: optionalText,
    url: optionalText,
    ...publishFields,
  },
  withDates,
);
schema.index({ status: 1, order: 1 });

export const Integration = defineModel("Integration", schema);
