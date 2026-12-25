"use client";

import { useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/Fields";

interface ImageFieldProps extends Omit<ComponentProps<"input">, "value" | "onChange"> {
  value: string;
  onChange: (name: string) => void;
}

/** Chooses a picture and shows its name. Uploading to Cloudinary comes in B7. */
export function ImageField({ value, onChange, ...rest }: ImageFieldProps) {
  const [note, setNote] = useState("");
  return (
    <>
      <Input
        {...rest}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          onChange(file.name);
          setNote("Chosen, but not uploaded. Uploads start in module B7.");
        }}
      />
      <p className="mt-1 text-sm text-muted">
        {value ? `Now: ${value}. ` : "No picture yet. "}
        {note}
      </p>
    </>
  );
}
