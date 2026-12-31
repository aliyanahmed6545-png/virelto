import "server-only";
import { AdminProblem } from "@backend/admin-problem";
import { requirePicture } from "@backend/media";
import { formSchema } from "@/lib/validation/fields";
import type { AdminRecord, FieldConfig } from "@/types/admin";

/** Checks what arrived from a form. Fields that the form does not have are left out. */
export async function checkForm(fields: FieldConfig[], values: unknown): Promise<AdminRecord["values"]> {
  const checked = formSchema(fields).safeParse(values);
  if (!checked.success) {
    const { path, message } = checked.error.issues[0];
    throw new AdminProblem(message, path.length ? String(path[0]) : undefined);
  }
  for (const { name, type } of fields) {
    const src = checked.data[name];
    if (type === "image" && src) await requirePicture(name, String(src));
  }
  return checked.data;
}
