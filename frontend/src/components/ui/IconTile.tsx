import { createElement } from "react";
import { cn } from "@/lib/cn";
import { getIcon } from "@/lib/icons";

const sizes = {
  xs: "size-9 rounded-[10px] [&_svg]:size-5",
  sm: "size-[46px] rounded-[13px] [&_svg]:size-[25px]",
  md: "size-[62px] rounded-[18px] [&_svg]:size-[34px]",
  lg: "size-24 rounded-[28px] [&_svg]:size-[52px] max-[480px]:size-[76px] max-[480px]:rounded-[22px] max-[480px]:[&_svg]:size-[42px]",
};

interface IconTileProps {
  icon: string;
  size?: keyof typeof sizes;
  orange?: boolean;
  className?: string;
}

/** Put the class "tile-host" on the link or card around it for the hover effect. */
export function IconTile({ icon, size = "sm", orange, className }: IconTileProps) {
  return (
    <span className={cn("tile", orange && "tile-orange", sizes[size], className)} aria-hidden="true">
      {createElement(getIcon(icon), { strokeWidth: 1.8 })}
    </span>
  );
}
