import { Schema } from "@/lib/mongoose";
import type { ContactRequest } from "@/lib/validation/requests";
import { defineModel, optionalText, requestAdminFields, requiredText, withDates, type RequestAdminFields } from "./shared";

interface InquiryFields extends ContactRequest, RequestAdminFields {
  source: "website" | "chatbot";
  /** The page the visitor was on. */
  page: string;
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
    ...requestAdminFields,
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
