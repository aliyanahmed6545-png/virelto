import type { Metadata } from "next";
import { RequestsScreen } from "@/components/admin/RequestsScreen";
import { getRequests } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  await requireAdmin();
  return <RequestsScreen title="Inquiries" icon="contact" requests={await getRequests("inquiry")} />;
}
