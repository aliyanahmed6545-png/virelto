"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Field, FieldError, Input, Select, Textarea } from "@/components/ui/Fields";
import type { FieldConfig, LinkOption } from "@/types/admin";
import { IconPicker } from "./IconPicker";
import { ImageField } from "./ImageField";
import { LinkPicker } from "./LinkPicker";
import { ListField } from "./ListField";

// The text editor is large, so it is downloaded only for a form that needs it.
const RichTextField = dynamic(() => import("./RichTextField"), {
  ssr: false,
  loading: () => <div className="min-h-[420px] rounded-[11px] border-2 border-field bg-white" />,
});

interface RecordFieldProps {
  field: FieldConfig;
  value: string | string[];
  error?: string;
  /** The items a link field can point to. */
  links: LinkOption[];
  onChange: (value: string | string[]) => void;
}

const WIDE = ["textarea"];
const INPUT_TYPES: Partial<Record<FieldConfig["type"], string>> = { url: "url", email: "email", phone: "tel", whatsapp: "tel", date: "date", number: "number" };

export function RecordField({ field, value, error, links, onChange }: RecordFieldProps) {
  const id = `field-${field.name}`;
  const text = Array.isArray(value) ? "" : value;
  const items = Array.isArray(value) ? value : [];
  const targets = links.filter((link) => field.from?.includes(link.section));
  const shared = { id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-error`, "aria-required": field.required };
  const group = (control: ReactNode) => <Group id={id} field={field} error={error}>{control}</Group>;

  switch (field.type) {
    case "list":
    case "conversation":
      return group(<ListField id={id} items={items} onChange={onChange} conversation={field.type === "conversation"} word={field.word} />);
    case "image":
      return group(<ImageField id={id} label={field.label} value={text} onChange={onChange} />);
    case "richtext":
      return group(<RichTextField id={id} label={field.label} value={text} onChange={onChange} />);
    case "icon":
      return group(<IconPicker id={id} value={text} onChange={onChange} />);
    case "links":
      return group(<LinkPicker id={id} options={targets} value={items} onChange={onChange} />);
  }

  const choices =
    field.type === "link"
      ? [{ value: "", label: "None" }, ...targets.map(({ slug, name, draft }) => ({ value: slug, label: draft ? `${name} (draft)` : name }))]
      : (field.options ?? ["Draft", "Published"]).map((option) => ({ value: option, label: field.labels?.[option] ?? option }));

  return (
    <Field
      id={id}
      label={field.label}
      hint={field.hint}
      error={error}
      optional={!field.required && field.type !== "publish"}
      className={WIDE.includes(field.type) ? "col-span-full" : undefined}
    >
      {field.type === "textarea" ? (
        <Textarea {...shared} rows={4} value={text} onChange={(event) => onChange(event.target.value)} />
      ) : field.type === "select" || field.type === "publish" || field.type === "link" ? (
        <Select {...shared} value={text} onChange={(event) => onChange(event.target.value)}>
          {choices.map((choice) => (
            <option key={choice.value} value={choice.value}>{choice.label}</option>
          ))}
        </Select>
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

/** A label, hint and error for a field with several controls. */
function Group({ id, field, error, children }: { id: string; field: FieldConfig; error?: string; children: ReactNode }) {
  return (
    <fieldset className="col-span-full min-w-0">
      <legend className="mb-1.5 text-[15px] font-semibold">
        {field.label}
        {!field.required && <span className="font-normal text-muted"> (optional)</span>}
      </legend>
      {children}
      {field.hint && <p className="mt-1 text-sm text-muted">{field.hint}</p>}
      <FieldError id={`${id}-error`} message={error} />
    </fieldset>
  );
}
