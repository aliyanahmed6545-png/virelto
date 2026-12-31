import { z } from "zod";
import { icons } from "@/lib/icons";
import type { FieldConfig, FieldType } from "@/types/admin";

// Makes the rules for an admin form from its list of fields. The browser uses them for quick messages,
// and the server checks everything again with the same rules.

type Value = string | string[];

const LIMITS: Partial<Record<FieldType, number>> = { textarea: 600, richtext: 100_000, url: 300, image: 500 };

const isRealDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

/** What a filled-in field must look like, and what to say when it does not. */
const SHAPES: Partial<Record<FieldType, [fits: (value: string) => boolean, message: string]>> = {
  slug: [(value) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value), "Use small letters, numbers and single dashes."],
  url: [(value) => /^https:\/\/[^\s"'<>\\]+\.[^\s"'<>\\]+$/.test(value) && URL.canParse(value), "Start the address with https://"],
  email: [(value) => z.email().safeParse(value).success, "Check the email address."],
  phone: [(value) => /^\+?[\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")), "Use digits, spaces and + only."],
  whatsapp: [(value) => /^[1-9]\d{7,14}$/.test(value), "Use digits only, with the country code first."],
  number: [(value) => /^[1-9]\d{0,2}$/.test(value), "Use a whole number from 1."],
  date: [(value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && isRealDate(value), "Choose a date."],
  icon: [(value) => Object.hasOwn(icons, value), "Choose an icon."],
  publish: [(value) => value === "Draft" || value === "Published", "Choose Draft or Published."],
};

export function fieldSchema(field: FieldConfig): z.ZodType<Value> {
  const { type, label, required, options } = field;
  const needed = `${label} is needed.`;

  if (type === "list" || type === "conversation" || type === "links") {
    return z.array(z.string().trim().max(field.max ?? 300, "One line is too long."))
      .max(30, "Use 30 lines or fewer.")
      .transform((lines) => lines.filter(Boolean))
      .refine((lines) => !required || lines.length > 0, needed);
  }

  const max = field.max ?? LIMITS[type] ?? 160;
  const shape = SHAPES[type];
  // The editor writes "<p></p>" when it is empty.
  const isEmpty = (value: string) => !(type === "richtext" ? value.replace(/<[^>]*>|&nbsp;/g, "") : value).trim();
  return z.string().trim()
    .max(max, `Use ${max} characters or fewer.`)
    .refine((value) => !(required || type === "publish") || !isEmpty(value), needed)
    .refine((value) => !shape || !value || shape[0](value), shape?.[1])
    .refine((value) => type !== "select" || !options || options.includes(value), "Choose one of the options.");
}

export const formSchema = (fields: FieldConfig[]) =>
  z.object(Object.fromEntries(fields.map((field) => [field.name, fieldSchema(field)])));

/** The message for one field, or an empty text when it is right. */
export const checkField = (field: FieldConfig, value: Value) =>
  fieldSchema(field).safeParse(value).error?.issues[0].message ?? "";
