import "server-only";
import { revalidateTag } from "next/cache";
import type { ContentTag } from "./query";

/** Call this after an admin saves (B5 and B7). The next visitor gets pages with the new content. */
export function refreshContent(...tags: ContentTag[]) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
}
