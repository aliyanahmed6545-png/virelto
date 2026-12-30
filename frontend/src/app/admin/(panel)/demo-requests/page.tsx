import type { Metadata } from "next";
import { RequestsList } from "@/components/admin/RequestsList";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Demo requests" };

export default async function DemoRequestsPage({ searchParams }: PageProps<"/admin/demo-requests">) {
  await requireAdmin();
  return <RequestsList kind="demo" searchParams={await searchParams} />;
}
