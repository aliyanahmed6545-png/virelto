import type { Metadata } from "next";
import { RequestsList } from "@/components/admin/RequestsList";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  await requireAdmin();
  return <RequestsList kind="inquiry" searchParams={await searchParams} />;
}
