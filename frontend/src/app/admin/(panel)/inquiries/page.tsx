import type { Metadata } from "next";
import { RequestsScreen } from "@/components/admin/RequestsScreen";
import { getRequests } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  return <RequestsScreen title="Inquiries" icon="contact" requests={await getRequests("inquiry")} />;
}
