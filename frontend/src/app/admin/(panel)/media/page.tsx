import type { Metadata } from "next";
import { MediaScreen } from "@/components/admin/MediaScreen";
import { requireAdmin } from "@/lib/auth/session";
import { cloudinaryReady } from "@/lib/cloudinary";
import { getMedia } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  await requireAdmin();
  return <MediaScreen files={await getMedia()} ready={cloudinaryReady()} />;
}
