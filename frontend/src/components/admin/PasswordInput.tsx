"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/Fields";

/** A password box with an eye button that shows or hides what was typed. */
export function PasswordInput({ id, ...rest }: Omit<ComponentProps<"input">, "type" | "className">) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <div className="relative">
      {/* Microsoft Edge has its own eye button. Without the last class there would be two. */}
      <Input id={id} type={visible ? "text" : "password"} spellCheck={false} autoCapitalize="none" className="pr-14 [&::-ms-reveal]:hidden" {...rest} />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
        aria-controls={id}
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-0.5 my-auto grid size-11 place-items-center rounded-[10px] text-muted hover:text-deep"
      >
        <Icon aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
