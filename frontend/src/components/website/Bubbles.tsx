import { cn } from "@/lib/cn";
import type { Message } from "@/types/content";

/** A sample conversation: the agent on the right, the customer on the left. */
export function Bubbles({ messages, className }: { messages: Message[]; className?: string }) {
  return (
    <ul className={cn("grid content-start gap-2.5", className)}>
      {messages.map((message) => (
        <li
          key={message.text}
          className={cn(
            "max-w-[84%] animate-bubble px-4 py-3",
            message.from === "agent"
              ? "justify-self-end rounded-[18px_18px_5px_18px] bg-deep text-white"
              : "justify-self-start rounded-[18px_18px_18px_5px] bg-pale text-ink",
          )}
        >
          <span className="sr-only">{message.from === "agent" ? "Agent: " : "Customer: "}</span>
          {message.text}
        </li>
      ))}
    </ul>
  );
}
