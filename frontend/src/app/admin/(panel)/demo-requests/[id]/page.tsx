import type { Metadata } from "next";
import { RequestView } from "@/components/admin/RequestView";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Demo request" };

export default async function DemoRequestPage({ params }: PageProps<"/admin/demo-requests/[id]">) {
  await requireAdmin();
  return <RequestView kind="demo" id={(await params).id} />;
}
