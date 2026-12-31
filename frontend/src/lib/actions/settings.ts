"use server";

import { z } from "zod";
import { AdminProblem } from "@backend/admin-problem";
import { saveSettings, saveTexts } from "@backend/settings";
import { attemptChange, WRONG_DATA } from "@/lib/admin/attempt-change";
import { checkForm } from "@/lib/admin/check-form";
import { formConfig, SOCIAL_NETWORKS, TEXT_GROUPS, type FormName } from "@/lib/admin/forms";
import { refreshContent } from "@/lib/data/refresh";
import type { AdminRecord } from "@/types/admin";

const formNameSchema = z.enum(["settings", ...TEXT_GROUPS]);

/** Saves the settings, or the texts of one page. */
export async function saveForm(form: FormName, values: AdminRecord["values"]) {
  return attemptChange(async () => {
    const name = formNameSchema.safeParse(form);
    if (!name.success) throw new AdminProblem(WRONG_DATA);
    const fields = formConfig(name.data).groups.flatMap((group) => group.fields);
    // These forms have only fields with one text.
    const checked = (await checkForm(fields, values)) as Record<string, string>;

    if (name.data === "settings") {
      const { companyName, logo, footerText, whatsapp, phone, email, address, seoTitle, seoDescription, seoImage } = checked;
      const social = Object.entries(SOCIAL_NETWORKS).flatMap(([key, label]) => (checked[key] ? [{ name: label, url: checked[key] }] : []));
      await saveSettings({ companyName, logo, footerText, whatsapp, phone, email, address, social, seoTitle, seoDescription, seoImage });
    } else {
      await saveTexts(name.data, checked);
    }
    refreshContent("settings");
  });
}
