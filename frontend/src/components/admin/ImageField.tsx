"use client";

import { Images } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ActionButton } from "./ActionButton";
import { PicturePicker } from "./PicturePicker";

interface ImageFieldProps {
  id: string;
  label: string;
  /** The address of the picture, or an empty text. */
  value: string;
  onChange: (src: string) => void;
}

/** Shows the chosen picture, with buttons to choose another one or to take it away. */
export function ImageField({ id, label, value, onChange }: ImageFieldProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [choosing, setChoosing] = useState(false);

  const action = value ? "Change picture" : "Choose picture";

  const close = () => {
    setChoosing(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {value && (
        <span className="relative block h-[100px] w-[150px] overflow-hidden rounded-card border border-line bg-pale">
          <Image src={value} alt="The chosen picture" fill sizes="200px" className="object-contain" />
        </span>
      )}
      <Button ref={buttonRef} id={id} variant="outline" className="text-deep" aria-label={`${action}: ${label}`} aria-describedby={`${id}-error`} onClick={() => setChoosing(true)}>
        <Images aria-hidden="true" /> {action}
      </Button>
      {value && (
        <ActionButton danger aria-label={`Remove picture: ${label}`} onClick={() => { onChange(""); buttonRef.current?.focus(); }}>
          Remove
        </ActionButton>
      )}
      {choosing && (
        <PicturePicker
          onClose={close}
          onChoose={(src) => {
            onChange(src);
            close();
          }}
        />
      )}
    </div>
  );
}
