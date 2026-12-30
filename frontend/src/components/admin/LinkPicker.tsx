import type { CatalogSection, LinkOption } from "@/types/admin";

const TITLES: Record<CatalogSection, string> = {
  products: "Products", features: "Features", solutions: "Solutions", services: "Services", industries: "Industries",
};

interface LinkPickerProps {
  id: string;
  options: LinkOption[];
  value: string[];
  onChange: (slugs: string[]) => void;
}

/** Choose several items to link to. They appear on the website in the order they were chosen. */
export function LinkPicker({ id, options, value, onChange }: LinkPickerProps) {
  const sections = [...new Set(options.map((option) => option.section))];
  return (
    <div className="max-h-[260px] overflow-y-auto rounded-control border-2 border-line p-3">
      {sections.map((section) => (
        <div key={section} role="group" aria-label={TITLES[section]} className="mb-2 last:mb-0">
          {sections.length > 1 && <p className="px-2 pt-1 text-sm font-bold text-muted">{TITLES[section]}</p>}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-x-2">
            {options.filter((option) => option.section === section).map((option) => (
              <label key={option.slug} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-2 hover:bg-pale">
                <input
                  type="checkbox"
                  id={option === options[0] ? id : undefined}
                  checked={value.includes(option.slug)}
                  onChange={(event) =>
                    onChange(event.target.checked ? [...value, option.slug] : value.filter((slug) => slug !== option.slug))
                  }
                  className="size-5 shrink-0 accent-deep"
                />
                <span>
                  {option.name}
                  {option.draft && <span className="text-sm text-muted"> (draft)</span>}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
