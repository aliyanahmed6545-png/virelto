import type { ReactNode } from "react";
import { IconTile } from "./IconTile";

interface EmptyStateProps {
  icon: string;
  title: string;
  text: string;
  children?: ReactNode;
}

export function EmptyState({ icon, title, text, children }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-3 rounded-[20px] border-2 border-dashed border-dash px-5 py-12 text-center">
      <IconTile icon={icon} size="md" />
      <h2 className="text-xl tracking-normal">{title}</h2>
      <p className="max-w-[48ch] text-muted">{text}</p>
      {children}
    </div>
  );
}
