import { z } from "zod";
import { REQUEST_STATUSES } from "@/types/admin";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).catch("");

/** The filter of a request list, as it is in the page address. A wrong value counts as "no filter". */
export const requestFilterSchema = z.object({
  q: z.string().trim().max(100).catch(""),
  status: z.enum(REQUEST_STATUSES).or(z.literal("")).catch(""),
  from: day,
  to: day,
  show: z.enum(["active", "archived"]).catch("active"),
  page: z.coerce.number().int().min(1).max(100_000).catch(1),
});
export type RequestFilter = z.infer<typeof requestFilterSchema>;

/** The filter as the last part of an address, without the empty parts. */
export function filterQuery(filter: Partial<RequestFilter>) {
  const { page = 1, show = "active", ...rest } = filter;
  const parts = Object.entries(rest).filter(([, value]) => value) as [string, string][];
  if (show !== "active") parts.push(["show", show]);
  if (page > 1) parts.push(["page", String(page)]);
  return parts.length ? `?${new URLSearchParams(parts)}` : "";
}

export const requestKindSchema = z.enum(["inquiry", "demo"]);
export const requestChangeSchema = z.object({
  status: z.enum(REQUEST_STATUSES).optional(),
  notes: z.string().trim().max(5000, "Use 5000 characters or fewer.").optional(),
  archived: z.boolean().optional(),
});
