import { z } from "zod";

// The browser forms use these rules now. The server will use the same ones in B3.

const text = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer.`);
const required = (message: string, max: number) =>
  z.string().trim().min(1, message).max(max, `Use ${max} characters or fewer.`);

const name = required("Enter your name.", 100);
const email = required("Enter your email address.", 200).refine(
  (value) => !value || z.email().safeParse(value).success,
  "Check the email address. It should look like name@company.com.",
);
const phone = required("Enter a phone number.", 30).refine((value) => {
  const digits = value.replace(/\D/g, "").length;
  return !value || (/^[+\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15);
}, "Check the phone number. Include the country code.");

export const TIMES = ["Any time", "Morning", "Afternoon", "Evening"] as const;
export const NOT_SURE = "Not sure yet";

export const contactSchema = z.object({
  name,
  email,
  phone,
  company: text(150),
  subject: required("Enter a subject.", 150),
  message: required("Write a short message.", 3000),
});

export const demoSchema = z.object({
  name,
  email,
  phone,
  company: text(150),
  country: required("Enter your country.", 100),
  interest: required("Choose what you are interested in.", 100),
  time: z.enum(TIMES),
  message: text(3000),
});

export type ContactRequest = z.infer<typeof contactSchema>;
export type DemoRequest = z.infer<typeof demoSchema>;
