"use client";

import { RefreshCw, Undo2, UserRound } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/types/content";
import { SocialLinks } from "./SocialLinks";

const face = "col-start-1 row-start-1 flex flex-col rounded-[20px] [backface-visibility:hidden]";

/** Photo, name and role on the front. A click turns the card to the details and links. */
export function TeamCard({ member }: { member: TeamMember }) {
  const [flipped, setFlipped] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  // The hidden side is inert, so the keyboard must move to the side that is shown.
  const flip = (next: boolean) => {
    flushSync(() => setFlipped(next));
    (next ? backRef : openRef).current?.focus({ preventScroll: true });
  };

  return (
    <div className="h-full [perspective:1200px]" onKeyDown={(event) => event.key === "Escape" && flipped && flip(false)}>
      <div
        className={cn(
          "grid h-full transition-transform duration-700 ease-brand [transform-style:preserve-3d]",
          flipped && "[transform:rotateY(180deg)]",
        )}
      >
        <div
          inert={flipped}
          className={cn(face, "group relative border-2 bg-white p-4", member.placeholder ? "border-dashed border-dash" : "border-line")}
        >
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[14px] bg-pale text-dash">
            {member.photo ? (
              <Image
                src={member.photo}
                alt={`Photo of ${member.name}`}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 390px"
                className="object-cover"
              />
            ) : (
              <UserRound aria-hidden="true" strokeWidth={1.2} className="size-1/2" />
            )}
          </div>
          <div className="mt-4 flex flex-1 items-start justify-between gap-3 px-1.5 pb-1">
            <div>
              <h3 className="text-xl">
                <button ref={openRef} type="button" onClick={() => flip(true)} className="text-left after:absolute after:inset-0 after:rounded-[20px]">
                  {member.name}
                  <span className="sr-only">, show details and links</span>
                </button>
              </h3>
              <p className="mt-0.5 text-muted">{member.role}</p>
            </div>
            <RefreshCw aria-hidden="true" className="mt-1 size-5 shrink-0 text-deep transition-transform duration-[240ms] group-hover:rotate-90" />
          </div>
        </div>

        <div inert={!flipped} className={cn(face, "bg-navy p-6 text-white [transform:rotateY(180deg)]")}>
          <p className="text-xl font-bold leading-tight">{member.name}</p>
          <p className="mt-1 text-on-navy">{member.role}</p>
          <p className="mb-5 mt-4">{member.about}</p>
          <div className="mt-auto">
            <SocialLinks member={member} />
            <button
              ref={backRef}
              type="button"
              onClick={() => flip(false)}
              className="mt-3 flex min-h-11 items-center gap-2 font-semibold text-on-navy hover:text-white"
            >
              <Undo2 aria-hidden="true" className="size-5" /> Back to photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
