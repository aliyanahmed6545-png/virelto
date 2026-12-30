import { Schema } from "@/lib/mongoose";
import { defineModel, requiredText, withDates } from "./shared";

interface AdminUserFields {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
}

/** Empty until B4, where the roles and the login library are chosen. */
const schema = new Schema<AdminUserFields>(
  {
    name: requiredText,
    email: { ...requiredText, lowercase: true, unique: true },
    // Never the password itself. "select: false" leaves it out unless a query asks for it.
    passwordHash: { type: String, required: true, select: false },
    role: requiredText,
  },
  withDates,
);

export const AdminUser = defineModel("AdminUser", schema);
