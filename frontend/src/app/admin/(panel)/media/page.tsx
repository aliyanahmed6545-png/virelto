import type { Metadata } from "next";
import { MediaScreen } from "@/components/admin/MediaScreen";
import { getMedia } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  return <MediaScreen files={await getMedia()} />;
}
