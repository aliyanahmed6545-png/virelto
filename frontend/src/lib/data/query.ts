import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { connectToDatabase } from "@backend/connect";

/** The name of each kind of content in the cache. Admin saves use it to refresh the right pages. */
export type ContentTag =
  | "products" | "features" | "solutions" | "services" | "industries"
  | "integrations" | "blog" | "testimonials" | "team" | "media" | "settings";

/** Changes made directly in Atlas appear on the live site after this many seconds. */
const MAX_AGE = 300;

export const published = { status: "Published" } as const;
export const inOrder = { order: 1, name: 1 } as const;

/**
 * Wraps a database query so that every page can share its result.
 * While you develop, nothing is kept between page loads, so a change in Atlas shows at once.
 */
export function contentQuery<T>(tag: ContentTag, query: () => Promise<T>): () => Promise<T> {
  const load = async () => {
    await connectToDatabase();
    return query();
  };
  if (process.env.NODE_ENV === "development") return cache(load);
  // The text of the query is part of the key, so changed code never reads an old result.
  return cache(unstable_cache(load, [tag, query.toString()], { tags: [tag], revalidate: MAX_AGE }));
}

/** Turns database documents into plain objects. The query must select the fields the page needs. */
export async function toPlain<T>(documents: PromiseLike<object[]>): Promise<T[]> {
  return JSON.parse(JSON.stringify(await documents));
}
