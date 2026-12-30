import { Schema } from "@/lib/mongoose";
import { TIMES, type DemoRequest as DemoFormFields } from "@/lib/validation/requests";
import { REQUEST_STATUSES, type RequestStatus } from "@/types/admin";
import { defineModel, optionalText, requiredText, withDates } from "./shared";

interface DemoRequestFields extends DemoFormFields {
  /** The page the visitor was on. */
  page: string;
  status: RequestStatus;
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
    status: { type: String, enum: REQUEST_STATUSES, default: "New", required: true },
  },
  withDates,
);
schema.index({ createdAt: -1 });
schema.index({ status: 1, createdAt: -1 });

export const DemoRequest = defineModel("DemoRequest", schema);
