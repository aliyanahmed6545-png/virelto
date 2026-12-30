import { z } from "zod";
import { defaultSamples } from "@/lib/admin/default-samples";
import { icons } from "@/lib/icons";
import { CATALOG_SECTIONS, type CatalogSection } from "@/types/admin";
import type { Sample } from "@/types/content";

// The server checks every admin form again with these rules, because a request can also come from outside the form.

const text = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer.`);
const needed = (message: string, max: number) => text(max).min(1, message);
const slug = needed("Slug is needed.", 80).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and single dashes.");

const different = (values: string[]) => new Set(values).size === values.length;
const lines = (min: number, max: number, length: number, message: string) =>
  z.array(needed("Fill in every line, or remove it.", length))
    .min(min, message)
    .max(max, `Use ${max} lines or fewer.`)
    .refine(different, "Two lines are the same.");
const links = (max: number) => z.array(slug).max(max, `Choose ${max} or fewer.`).refine(different, "An item is chosen twice.");

const shared = {
  name: needed("Name is needed.", 80),
  slug,
  icon: z.string().refine((value) => Object.hasOwn(icons, value), "Choose an icon."),
  description: needed("Description is needed.", 400),
  points: lines(1, 6, 160, "Add at least one point."),
  related: links(8),
  publish: z.enum(["Draft", "Published"]),
  order: z.string().trim().regex(/^([1-9]\d{0,2})?$/, "Use a whole number from 1.").transform((value) => (value ? Number(value) : undefined)),
};
const sample = z.enum(Object.keys(defaultSamples) as Sample["type"][]).transform((kind): Sample => defaultSamples[kind]);

/** The rules for each section. Fields that a form does not have are left out. */
export const catalogSchemas = {
  products: z.object({
    ...shared,
    sample,
    key: z.enum(["", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0"]),
    goodFor: needed("Good for is needed.", 120),
    usedIn: text(120),
    useCases: lines(0, 6, 160, ""),
    industries: links(20),
  }),
  features: z.object({ ...shared, sample, group: z.enum(["Dialing", "Agents", "Records", "Compliance"]) }),
  solutions: z.object({ ...shared, sample }),
  services: z.object({ ...shared, sample }),
  industries: z.object({
    ...shared,
    callTitle: needed("Title of the sample call is needed.", 100),
    suggestedProduct: z.union([z.literal(""), slug]),
    conversation: lines(2, 8, 300, "Write at least two lines.").transform((messages): Sample => ({
      type: "conversation",
      messages: messages.map((line, i) => ({ from: i % 2 ? "customer" : "agent", text: line })),
    })),
  }).transform(({ conversation, ...rest }) => ({ ...rest, sample: conversation })),
} satisfies Record<CatalogSection, z.ZodType>;

export const sectionSchema = z.enum(CATALOG_SECTIONS);
/** The id that MongoDB gives to every item. */
export const idSchema = z.string().regex(/^[a-f\d]{24}$/);
