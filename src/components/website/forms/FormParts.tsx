import { useId } from "react";
import type { FieldErrors, FieldValues, Path, UseFormRegister } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Fields";

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  type?: "text" | "email" | "tel" | "textarea";
  autoComplete?: string;
  options?: readonly string[];
  optional?: boolean;
  wide?: boolean;
}

/** One labelled field, connected to React Hook Form. */
export function FormField<T extends FieldValues>(props: FormFieldProps<T>) {
  const { name, label, register, errors, type = "text", autoComplete, options, optional, wide } = props;
  const id = useId();
  const error = errors[name]?.message;
  const message = typeof error === "string" ? error : undefined;
  const shared = {
    id,
    autoComplete,
    "aria-required": !optional,
    "aria-invalid": Boolean(message),
    "aria-describedby": `${id}-error`,
    ...register(name),
  };

  return (
    <Field id={id} label={label} error={message} optional={optional} className={wide ? "col-span-full" : undefined}>
      {options ? (
        <Select {...shared}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      ) : type === "textarea" ? (
        <Textarea {...shared} />
      ) : (
        <Input type={type} {...shared} />
      )}
    </Field>
  );
}

export const formGrid = "grid grid-cols-2 gap-4 max-[520px]:grid-cols-1";

export function SendButton({ sending, children }: { sending: boolean; children: string }) {
  return (
    <div className="col-span-full">
      <Button type="submit" disabled={sending} className="max-[520px]:w-full">
        {sending ? "Sending..." : children}
      </Button>
    </div>
  );
}
