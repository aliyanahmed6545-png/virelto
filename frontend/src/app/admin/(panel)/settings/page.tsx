import type { Metadata } from "next";
import { GroupForm } from "@/components/admin/GroupForm";
import { requireAdmin } from "@/lib/auth/session";
import { getFormValues } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 text-[clamp(28px,3vw,36px)]">Website settings</h1>
      <GroupForm form="settings" saved={await getFormValues("settings")} />
    </>
  );
}
