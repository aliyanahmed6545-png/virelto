import type { Metadata } from "next";
import { MediaScreen } from "@/components/admin/MediaScreen";
import { getMedia } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  await requireAdmin();
  return <MediaScreen files={await getMedia()} />;
}
