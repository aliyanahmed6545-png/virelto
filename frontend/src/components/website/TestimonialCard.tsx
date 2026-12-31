import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types/content";

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure
      className={cn(
        "grid content-start gap-[22px] rounded-[20px] border-2 p-[26px]",
        item.placeholder ? "border-dashed border-dash text-muted" : "border-line",
      )}
    >
      <svg viewBox="0 0 36 28" aria-hidden="true" className="w-9 fill-orange">
        <path d="M0 28V14C0 6 5 1 14 0v6c-4 1-6 3-6 7h6v15zm20 0V14C20 6 25 1 34 0v6c-4 1-6 3-6 7h6v15z" />
      </svg>
      <blockquote>{item.quote}</blockquote>
      <figcaption className="flex items-center gap-3 text-[15px]">
        {item.photo ? (
          <Image src={item.photo} alt="" width={88} height={88} className="size-11 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="size-11 shrink-0 rounded-full bg-pale" />
        )}
        <span>
          {item.name}
          {item.role && <span className="block text-muted">{item.role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
