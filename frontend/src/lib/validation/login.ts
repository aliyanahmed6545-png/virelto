import { z } from "zod";

export const MIN_PASSWORD = 12;
export const MAX_PASSWORD = 128;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().max(200).pipe(z.email()),
  password: z.string().min(1).max(MAX_PASSWORD),
});

export const isEmail = (text: string) => loginSchema.shape.email.safeParse(text).success;
