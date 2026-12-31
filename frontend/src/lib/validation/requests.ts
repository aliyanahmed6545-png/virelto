import { z } from "zod";

// The browser and the server use the same rules.

// Our security headers do not allow code made while the page runs, so Zod must not try it.
z.config({ jitless: true });

const text = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer.`);
const required = (message: string, max: number) =>
  z.string().trim().min(1, message).max(max, `Use ${max} characters or fewer.`);

const name = required("Enter your name.", 100);
const email = required("Enter your email address.", 200).refine(
  (value) => !value || z.email().safeParse(value).success,
  "Check the email address. It should look like name@company.com.",
);
const isPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").length;
  return /^[+\d\s().-]{7,30}$/.test(value) && digits >= 7 && digits <= 15;
};
const phone = required("Enter a phone number.", 30).refine(
  (value) => !value || isPhone(value),
  "Check the phone number. Include the country code.",
);

/** The chatbot takes a phone number or an email address in one answer. */
export const isPhoneOrEmail = (value: string) =>
  isPhone(value) || (value.length <= 200 && z.email().safeParse(value).success);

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

export const chatSchema = z.object({
  name,
  contact: z.string().trim().refine(isPhoneOrEmail, "Enter a phone number or an email address."),
  product: text(100),
  message: required("Write a short message.", 500),
});

/** Everything the server receives, with the details that help to stop spam. */
export const submissionSchema = z.object({
  request: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("contact"), data: contactSchema }),
    z.object({ kind: z.literal("demo"), data: demoSchema }),
    z.object({ kind: z.literal("chat"), data: chatSchema }),
  ]),
  /** The page the visitor was on. */
  page: z.string().max(200).regex(/^\/[\w\-/]*$/),
  /** The hidden field. People leave it empty. */
  trap: z.string().max(200),
  filledInMs: z.number(),
});

export type ContactRequest = z.infer<typeof contactSchema>;
export type DemoRequest = z.infer<typeof demoSchema>;
export type ChatRequest = z.infer<typeof chatSchema>;
export type Submission = z.infer<typeof submissionSchema>;
export type VisitorRequest = Submission["request"];
export type SubmitResult = "saved" | "too-many" | "failed";
