import { Schema } from "@/lib/mongoose";
import { TIMES, type DemoRequest as DemoFormFields } from "@/lib/validation/requests";
import { defineModel, optionalText, requestAdminFields, requiredText, withDates, type RequestAdminFields } from "./shared";

interface DemoRequestFields extends DemoFormFields, RequestAdminFields {
  /** The page the visitor was on. */
  page: string;
}

const schema = new Schema<DemoRequestFields>(
  {
    name: requiredText,
    email: { ...requiredText, lowercase: true },
    phone: requiredText,
    company: optionalText,
    country: requiredText,
    interest: requiredText,
    time: { type: String, enum: TIMES, default: "Any time" },
    message: optionalText,
    page: optionalText,
    ...requestAdminFields,
  },
  withDates,
);
schema.index({ createdAt: -1 });
schema.index({ status: 1, createdAt: -1 });

export const DemoRequest = defineModel("DemoRequest", schema);
