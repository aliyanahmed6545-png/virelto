"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, FieldError, Input, Select, Textarea } from "@/components/ui/Fields";
import type { FieldConfig } from "@/types/admin";
import { IconPicker } from "./IconPicker";
import { ImageField } from "./ImageField";

interface RecordFieldProps {
  field: FieldConfig;
  value: string | string[];
  error?: string;
  onChange: (value: string | string[]) => void;
}

const WIDE = ["textarea", "list", "icon", "image"];
const INPUT_TYPES: Partial<Record<FieldConfig["type"], string>> = { url: "url", whatsapp: "tel", date: "date", number: "number" };

export function RecordField({ field, value, error, onChange }: RecordFieldProps) {
  const id = `field-${field.name}`;
  const wide = WIDE.includes(field.type) ? "col-span-full" : undefined;
  const text = Array.isArray(value) ? "" : value;
  const shared = { id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-error`, "aria-required": field.required };

  if (field.type === "list") return <ListField field={field} id={id} items={Array.isArray(value) ? value : []} onChange={onChange} />;

  if (field.type === "icon") {
    return (
      <fieldset className={wide}>
        <legend className="mb-1.5 text-[15px] font-semibold">{field.label}</legend>
        <IconPicker id={id} value={text} onChange={onChange} />
        <FieldError id={`${id}-error`} message={error} />
      </fieldset>
    );
  }

  return (
    <Field id={id} label={field.label} hint={field.hint} error={error} optional={!field.required && field.type !== "publish"} className={wide}>
      {field.type === "textarea" ? (
        <Textarea {...shared} rows={field.name === "body" ? 14 : 4} value={text} onChange={(event) => onChange(event.target.value)} />
      ) : field.type === "select" || field.type === "publish" ? (
        <Select {...shared} value={text} onChange={(event) => onChange(event.target.value)}>
          {(field.options ?? ["Draft", "Published"]).map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      ) : field.type === "image" ? (
        <ImageField {...shared} value={text} onChange={onChange} />
      ) : (
        <Input
          {...shared}
          type={INPUT_TYPES[field.type] ?? "text"}
          min={field.type === "number" ? 1 : undefined}
          value={text}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Field>
  );
}

function ListField({ field, id, items, onChange }: { field: FieldConfig; id: string; items: string[]; onChange: (value: string[]) => void }) {
  return (
    <fieldset className="col-span-full">
      <legend className="mb-1.5 text-[15px] font-semibold">{field.label}</legend>
      <div className="grid gap-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <Input
              id={i === 0 ? id : undefined}
              aria-label={`Point ${i + 1}`}
              value={item}
              onChange={(event) => onChange(items.map((old, n) => (n === i ? event.target.value : old)))}
            />
            <button
              type="button"
              aria-label={`Remove point ${i + 1}`}
              onClick={() => onChange(items.filter((_, n) => n !== i))}
              className="grid w-[50px] shrink-0 place-items-center rounded-[11px] text-bad hover:bg-[#fde7e5]"
            >
              <Trash2 aria-hidden="true" className="size-5" />
            </button>
          </div>
        ))}
      </div>
      {field.hint && <p className="mt-1 text-sm text-muted">{field.hint}</p>}
      <Button variant="outline" className="mt-2 min-h-11! text-deep" onClick={() => onChange([...items, ""])}>
        <Plus aria-hidden="true" /> Add point
      </Button>
    </fieldset>
  );
}
