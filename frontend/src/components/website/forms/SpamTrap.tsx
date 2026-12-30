import type { RefObject } from "react";

/** A field that people cannot see or reach. Spam programs fill it in, and that gives them away. */
export function SpamTrap({ inputRef }: { inputRef: RefObject<HTMLInputElement | null> }) {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        Leave this field empty
        <input ref={inputRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
