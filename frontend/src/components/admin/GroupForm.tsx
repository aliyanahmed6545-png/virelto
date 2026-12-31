"use client";

import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import { saveForm } from "@/lib/actions/settings";
import { formConfig, type FormName } from "@/lib/admin/forms";
import { checkField } from "@/lib/validation/fields";
import type { AdminRecord } from "@/types/admin";
import { RecordField } from "./RecordField";
import { useToast } from "./Toast";
import { useChange } from "./use-change";

/** The form for the settings, or for the texts of a page. The fields come from lib/admin/forms.ts. */
export function GroupForm({ form, saved }: { form: FormName; saved: AdminRecord["values"] }) {
  const { groups, text, href } = formConfig(form);
  const fields = groups.flatMap((group) => group.fields);
  const formRef = useRef<HTMLFormElement>(null);
  const toast = useToast();
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, saved[name] ?? ""])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, change] = useChange();

  const showErrors = (found: Record<string, string>) => {
    setErrors(found);
    const bad = fields.find((field) => found[field.name]);
    if (bad) formRef.current?.querySelector<HTMLElement>(`#field-${bad.name}`)?.focus();
    return Boolean(bad);
  };

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    if (busy || showErrors(Object.fromEntries(fields.map((field) => [field.name, checkField(field, values[field.name])])))) return;
    change(() => saveForm(form, values), (result) => {
      if (!result.ok) showErrors(result.errors ?? {});
      toast(result.ok ? "Saved. The website shows it now." : result.message, result.ok ? "good" : "bad");
    });
  };

  return (
    <form ref={formRef} noValidate onSubmit={save} className="grid max-w-[820px] gap-7">
      {text && <p className="text-muted">{text}</p>}
      {groups.map((group) => (
        <fieldset key={group.title} className="grid min-w-0 grid-cols-2 gap-5 rounded-card border border-line p-5 max-[640px]:grid-cols-1">
          <legend className="px-2 text-xl font-extrabold">{group.title}</legend>
          {group.fields.map((field) => (
            <RecordField
              key={field.name}
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              links={[]}
              onChange={(value) => {
                setValues((all) => ({ ...all, [field.name]: value }));
                if (errors[field.name]) setErrors((all) => ({ ...all, [field.name]: checkField(field, value) }));
              }}
            />
          ))}
        </fieldset>
      ))}
      <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-5 border-t border-line bg-white px-1 py-4">
        <Button type="submit" variant="blue" disabled={busy}>
          {busy ? "Saving..." : "Save changes"}
        </Button>
        <Link href={href} target="_blank" className="flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
          Open the page<span className="sr-only"> in a new tab</span>
        </Link>
      </div>
    </form>
  );
}
