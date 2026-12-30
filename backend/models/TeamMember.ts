import { Schema } from "@/lib/mongoose";
import type { TeamMember as TeamMemberFields } from "@/types/content";
import { defineModel, optionalText, publishFields, requiredText, withDates, type Publishable } from "./shared";

/** Everything here is public, so each person must agree to it first. */
const schema = new Schema<Omit<TeamMemberFields, "id"> & Publishable>(
  {
    name: requiredText,
    role: requiredText,
    about: optionalText,
    photo: optionalText,
    whatsapp: optionalText,
    instagram: optionalText,
    facebook: optionalText,
    placeholder: { type: Boolean, default: false },
    ...publishFields,
  },
  withDates,
);
schema.index({ status: 1, order: 1 });

export const TeamMember = defineModel("TeamMember", schema);
