"use client";

import { ArrowLeft } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { AdminRecord, FieldConfig, SectionConfig } from "@/types/admin";
import { RecordField } from "./RecordField";

type Values = AdminRecord["values"];

export const toSlug = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function emptyValue(field: FieldConfig, nextOrder: number): string | string[] {
  if (field.type === "list") return [""];
  if (field.type === "publish") return "Draft";
  if (field.type === "select") return field.options?.[0] ?? "";
  if (field.name === "order") return String(nextOrder);
  return "";
}

interface RecordFormProps {
  config: SectionConfig;
  record: AdminRecord | null;
  takenSlugs: string[];
  nextOrder: number;
  onSave: (values: Values) => void;
  onCancel: () => void;
}

/** Builds the add and edit form from the list of fields in lib/admin/sections.ts. */
export function RecordForm({ config, record, takenSlugs, nextOrder, onSave, onCancel }: RecordFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(config.fields.map((field) => [field.name, record?.values[field.name] ?? emptyValue(field, nextOrder)])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  // A new item gets its slug from the name until somebody types a slug.
  const [autoSlug, setAutoSlug] = useState(!record);

  const check = (field: FieldConfig, value: string | string[]): string => {
    const text = Array.isArray(value) ? value.join("") : value.trim();
    if (field.required && !text) return `${field.label} is needed.`;
    if (field.type === "slug" && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(text)) return "Use small letters, numbers and single dashes.";
    if (field.type === "slug" && takenSlugs.includes(text)) return "Another item already uses this slug.";
    if (field.type === "url" && text && !/^https:\/\/\S+\.\S+$/.test(text)) return "Start the address with https://";
    if (field.type === "whatsapp" && text && !/^[1-9]\d{7,14}$/.test(text)) return "Use digits only, with the country code first.";
    if (field.type === "number" && text && !/^[1-9]\d*$/.test(text)) return "Use a whole number from 1.";
    return "";
  };

  const change = (field: FieldConfig, value: string | string[]) => {
    const next = { ...values, [field.name]: value };
    if (field.type === "slug") setAutoSlug(false);
    if (field.name === config.nameField && autoSlug && "slug" in next) next.slug = toSlug(String(value));
    setValues(next);
    setErrors((all) => ({
      ...all,
      ...(all[field.name] && { [field.name]: check(field, value) }),
      ...(next.slug !== values.slug && { slug: "" }),
    }));
  };

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const found = Object.fromEntries(config.fields.map((field) => [field.name, check(field, values[field.name])]));
    setErrors(found);
    const bad = config.fields.find((field) => found[field.name]);
    if (bad) {
      formRef.current?.querySelector<HTMLElement>(`#field-${bad.name}`)?.focus();
      return;
    }
    onSave(
      Object.fromEntries(
        Object.entries(values).map(([key, value]) => [
          key,
          Array.isArray(value) ? value.map((item) => item.trim()).filter(Boolean) : value.trim(),
        ]),
      ),
    );
  };

  return (
    <form ref={formRef} noValidate onSubmit={save} className="max-w-[820px]">
      <button type="button" onClick={onCancel} className="mb-2 flex min-h-11 items-center gap-2 font-semibold text-deep hover:underline">
        <ArrowLeft aria-hidden="true" className="size-5" /> Back to {config.title.toLowerCase()}
      </button>
      <h1 className="mb-6 text-[clamp(28px,3vw,36px)]">
        {record ? `Edit ${String(record.values[config.nameField])}` : `Add ${config.singular}`}
      </h1>
      <div className="grid grid-cols-2 gap-5 max-[640px]:grid-cols-1">
        {config.fields.map((field) => (
          <RecordField
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(value) => change(field, value)}
          />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
        <Button type="submit" variant="blue">
          Save changes
        </Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
