import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/data/site";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  return (
    <>
      <h1 className="mb-6 text-[clamp(28px,3vw,36px)]">Website settings</h1>
      <SettingsForm settings={await getSettings()} />
    </>
  );
}
