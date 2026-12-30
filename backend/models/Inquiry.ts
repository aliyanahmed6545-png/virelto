import { Schema } from "@/lib/mongoose";
import type { ContactRequest } from "@/lib/validation/requests";
import { REQUEST_STATUSES, type RequestStatus } from "@/types/admin";
import { defineModel, optionalText, requiredText, withDates } from "./shared";

interface InquiryFields extends ContactRequest {
  source: "website" | "chatbot";
  /** The page the visitor was on. */
  page: string;
  status: RequestStatus;
}

/** Messages from the contact form and the chatbot. */
const schema = new Schema<InquiryFields>(
  {
    name: requiredText,
    email: { ...optionalText, lowercase: true },
    phone: optionalText,
    company: optionalText,
    subject: optionalText,
    message: optionalText,
    source: { type: String, enum: ["website", "chatbot"], required: true },
    page: optionalText,
    status: { type: String, enum: REQUEST_STATUSES, default: "New", required: true },
  },
  withDates,
);
// The chatbot asks for a phone number or an email address, so one of them can be empty.
schema.pre("validate", function () {
  if (!this.email && !this.phone) this.invalidate("email", "An inquiry needs an email address or a phone number.");
});

schema.index({ createdAt: -1 });
schema.index({ status: 1, createdAt: -1 });

export const Inquiry = defineModel("Inquiry", schema);
