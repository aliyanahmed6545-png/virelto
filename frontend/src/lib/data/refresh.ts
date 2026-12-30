import "server-only";
import { updateTag } from "next/cache";
import type { ContentTag } from "./query";

/**
 * Call this in a Server Action after an admin saves. The next visitor gets pages with the new content,
 * and the admin screen itself shows the new state too.
 */
export function refreshContent(...tags: ContentTag[]) {
  for (const tag of tags) updateTag(tag);
}
