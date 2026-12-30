import type { Metadata } from "next";
import { RequestsScreen } from "@/components/admin/RequestsScreen";
import { getRequests } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Demo requests" };

export default async function DemoRequestsPage() {
  await requireAdmin();
  return <RequestsScreen title="Demo requests" icon="vc-dialer" requests={await getRequests("demo")} />;
}
