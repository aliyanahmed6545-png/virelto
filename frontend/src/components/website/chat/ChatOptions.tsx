import Link from "next/link";
import type { Option } from "./engine";

const row =
  "flex min-h-[46px] w-full items-center gap-3 rounded-control bg-white px-2.5 py-1.5 text-left text-[15px] font-semibold no-underline transition-colors hover:bg-sky";

interface ChatOptionsProps {
  options: Option[];
  onChoose: (option: Option) => void;
  onLeave: () => void;
}

/** The numbered choices under a message. */
export function ChatOptions({ options, onChoose, onLeave }: ChatOptionsProps) {
  if (!options.length) return null;
  return (
    <ul aria-label="Options" className="grid gap-1.5">
      {options.map((option) => {
        const content = (
          <>
            <b className="grid size-[30px] shrink-0 place-items-center rounded-lg bg-navy text-white">{option.key}</b>
            {option.label}
          </>
        );
        return (
          <li key={option.key + option.label}>
            {!option.href ? (
              <button type="button" className={row} onClick={() => onChoose(option)}>
                {content}
              </button>
            ) : option.href.startsWith("/") ? (
              <Link href={option.href} className={row} onClick={onLeave}>
                {content}
              </Link>
            ) : (
              <a href={option.href} target="_blank" rel="noopener noreferrer" className={row}>
                {content}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
