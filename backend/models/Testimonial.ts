import { Schema } from "@/lib/mongoose";
import type { Testimonial as TestimonialFields } from "@/types/content";
import { defineModel, optionalText, publishFields, requiredText, withDates, type Publishable } from "./shared";

/** Real quotes need written permission. "placeholder" marks the ones that are not real. */
const schema = new Schema<Omit<TestimonialFields, "id"> & { photo: string } & Publishable>(
  {
    quote: requiredText,
    name: requiredText,
    role: optionalText,
    photo: optionalText,
    placeholder: { type: Boolean, default: false },
    ...publishFields,
  },
  withDates,
);
schema.index({ status: 1, order: 1 });

export const Testimonial = defineModel("Testimonial", schema);
