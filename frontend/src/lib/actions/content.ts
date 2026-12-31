"use server";

import { z } from "zod";
import { AdminProblem } from "@backend/admin-problem";
import { deleteContent, moveContent, saveContent, setContentStatus } from "@backend/content";
import { attemptChange, WRONG_DATA } from "@/lib/admin/attempt-change";
import { checkForm } from "@/lib/admin/check-form";
import { toFields } from "@/lib/admin/content-fields";
import { sections } from "@/lib/admin/sections";
import { refreshContent } from "@/lib/data/refresh";
import { idSchema } from "@/lib/validation/catalog";
import { CONTENT_SECTIONS, type AdminRecord, type ContentSection } from "@/types/admin";

// Integrations, articles, testimonials and team members.
// Anybody can send a request to a Server Action, so each one checks the login first and then the data.

const sectionSchema = z.enum(CONTENT_SECTIONS);

/** Checks the section, does the work and refreshes the public pages that show it. */
const change = (section: unknown, work: (section: ContentSection) => Promise<void>) =>
  attemptChange(async () => {
    const checked = sectionSchema.safeParse(section);
    if (!checked.success) throw new AdminProblem(WRONG_DATA);
    await work(checked.data);
    refreshContent(checked.data);
  });

function checkId(id: unknown): string {
  const checked = idSchema.safeParse(id);
  if (!checked.success) throw new AdminProblem(WRONG_DATA);
  return checked.data;
}

/** Adds an item when id is null, or saves the changes of an existing one. */
export async function saveContentItem(section: ContentSection, id: string | null, values: AdminRecord["values"]) {
  return change(section, async (name) => {
    const own = id === null ? null : checkId(id);
    const config = sections.find((item) => item.slug === name);
    if (!config) throw new AdminProblem(WRONG_DATA);
    const { fields, place } = toFields(name, await checkForm(config.fields, values));
    await saveContent(name, own, fields, place);
  });
}

export async function deleteContentItem(section: ContentSection, id: string) {
  return change(section, (name) => deleteContent(name, checkId(id)));
}

export async function publishContentItem(section: ContentSection, id: string, publish: boolean) {
  return change(section, (name) => setContentStatus(name, checkId(id), publish === true ? "Published" : "Draft"));
}

export async function moveContentItem(section: ContentSection, id: string, step: -1 | 1) {
  return change(section, async (name) => {
    if (name === "blog") throw new AdminProblem(WRONG_DATA);
    await moveContent(name, checkId(id), step === -1 ? -1 : 1);
  });
}
