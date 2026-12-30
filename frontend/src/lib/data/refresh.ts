import "server-only";
import { revalidateTag, updateTag } from "next/cache";
import { after } from "next/server";
import type { ContentTag } from "./query";

const SECOND_REFRESH_MS = 3000;

/**
 * Call this in a Server Action after an admin saves. The next visitor gets pages with the new content,
 * and the admin screen itself shows the new state too.
 */
export function refreshContent(...tags: ContentTag[]) {
  for (const tag of tags) updateTag(tag);

  // A page that read the database just before the save can still be stored just after the refresh above,
  // with the old text. The second refresh removes such a page. The admin does not wait for it.
  after(async () => {
    await new Promise((done) => setTimeout(done, SECOND_REFRESH_MS));
    for (const tag of tags) revalidateTag(tag, { expire: 0 });
  });
}
