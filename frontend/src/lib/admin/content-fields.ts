import "server-only";
import { AdminProblem } from "@backend/admin-problem";
import type { ContentFields } from "@backend/content";
import { cleanHtml, plainText } from "@/lib/clean-html";
import type { AdminRecord, ContentSection } from "@/types/admin";
import { BLOG_DRAWINGS } from "@/types/content";

// The admin forms and the database use slightly different fields. These two functions translate between them.

const isDrawing = (cover: unknown) => BLOG_DRAWINGS.some((name) => name === cover);

/** From the database to the form. */
export function toRecord(section: ContentSection, { _id, ...item }: ContentFields & { _id: string }): AdminRecord {
  const { status, order, placeholder, isSample, cover, tags, ...rest } = item;
  const texts = Object.fromEntries(Object.entries(rest).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
  return {
    id: _id,
    values: {
      ...texts,
      publish: String(status),
      order: String(order ?? ""),
      kind: placeholder || isSample ? "example" : "real",
      ...(section === "blog" && {
        tags: Array.isArray(tags) ? tags.map(String) : [],
        cover: isDrawing(cover) ? "" : String(cover ?? ""),
        drawing: isDrawing(cover) ? String(cover) : BLOG_DRAWINGS[0],
      }),
    },
  };
}

/** From the checked form to the database. */
export function toFields(section: ContentSection, values: AdminRecord["values"]): { fields: ContentFields; place?: number } {
  const { publish, order, kind, drawing, ...rest } = values;
  const fields: ContentFields = { ...rest, status: publish };
  const example = kind === "example";
  if (section === "testimonials" || section === "team") fields.placeholder = example;
  if (section === "blog") {
    fields.isSample = example;
    fields.cover = rest.cover || drawing;
    fields.body = cleanHtml(String(rest.body));
    if (!plainText(String(fields.body))) throw new AdminProblem("Article text is needed.", "body");
  }
  return { fields, place: order ? Number(order) : undefined };
}
