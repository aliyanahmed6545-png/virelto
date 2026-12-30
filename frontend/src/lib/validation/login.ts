import { z } from "zod";

export const MIN_PASSWORD = 12;
export const MAX_PASSWORD = 128;

export const emailSchema = z.string().trim().toLowerCase().max(200).pipe(z.email());

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(MAX_PASSWORD),
});

export const resetSchema = z
  .object({
    email: emailSchema,
    code: z.string().trim().regex(/^\d{6}$/, "The code has 6 digits."),
    password: z
      .string()
      .min(MIN_PASSWORD, `Use at least ${MIN_PASSWORD} characters for the password.`)
      .max(MAX_PASSWORD, `Use at most ${MAX_PASSWORD} characters for the password.`),
    again: z.string(),
  })
  .refine((data) => data.password === data.again, "The two passwords are not the same.");

export const isEmail = (text: string) => emailSchema.safeParse(text).success;
