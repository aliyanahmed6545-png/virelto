import type { Metadata } from "next";
import { RequestView } from "@/components/admin/RequestView";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Inquiry" };

export default async function InquiryPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  await requireAdmin();
  return <RequestView kind="inquiry" id={(await params).id} />;
}
