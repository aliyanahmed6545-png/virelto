import { Schema } from "@/lib/mongoose";
import type { Article } from "@/types/content";
import { defineModel, optionalText, publishFields, requiredText, slugField, withDates, type Publishable } from "./shared";

type BlogFields = Article & Pick<Publishable, "status">;

const schema = new Schema<BlogFields>(
  {
    slug: slugField,
    title: requiredText,
    excerpt: requiredText,
    category: requiredText,
    tags: [String],
    // The name of a drawing, or the address of an uploaded picture.
    cover: optionalText,
    author: requiredText,
    // Year first, so sorting the text also sorts the dates.
    date: { ...requiredText, match: [/^\d{4}-\d{2}-\d{2}$/, "Write the date as 2026-12-31."] },
    // Clean HTML: lib/clean-html.ts decides what is allowed.
    body: requiredText,
    seoTitle: optionalText,
    seoDescription: optionalText,
    isSample: { type: Boolean, default: false },
    status: publishFields.status,
  },
  withDates,
);
schema.index({ status: 1, date: -1 });

export const Blog = defineModel("Blog", schema);
