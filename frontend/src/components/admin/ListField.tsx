import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Fields";

interface ListFieldProps {
  id: string;
  items: string[];
  onChange: (value: string[]) => void;
  /** A sample call: the lines belong to the agent and the customer in turn. */
  conversation?: boolean;
  /** What one line is called. */
  word?: string;
}

/** Short lines of text that can be added and removed. */
export function ListField({ id, items, onChange, conversation, word = conversation ? "line" : "point" }: ListFieldProps) {
  return (
    <>
      <div className="grid gap-2">
        {items.map((item, i) => {
          const speaker = i % 2 ? "Customer" : "Agent";
          return (
            <div key={i} className="flex items-center gap-2">
              {conversation && <span aria-hidden="true" className="w-[84px] shrink-0 text-sm font-semibold text-muted">{speaker}</span>}
              <Input
                id={i === 0 ? id : undefined}
                aria-label={conversation ? `Line ${i + 1}, ${speaker.toLowerCase()}` : `${word[0].toUpperCase()}${word.slice(1)} ${i + 1}`}
                aria-describedby={`${id}-error`}
                value={item}
                onChange={(event) => onChange(items.map((old, n) => (n === i ? event.target.value : old)))}
              />
              <button
                type="button"
                aria-label={`Remove ${word} ${i + 1}`}
                onClick={() => onChange(items.filter((_, n) => n !== i))}
                className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[11px] text-bad hover:bg-[#fde7e5]"
              >
                <Trash2 aria-hidden="true" className="size-5" />
              </button>
            </div>
          );
        })}
      </div>
      <Button
        id={items.length ? undefined : id}
        variant="outline"
        className="mt-2 min-h-11! text-deep"
        onClick={() => onChange([...items, ""])}
      >
        <Plus aria-hidden="true" /> Add {word}
      </Button>
    </>
  );
}
