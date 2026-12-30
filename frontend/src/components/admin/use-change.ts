"use client";

import { useTransition } from "react";
import type { ActionResult } from "@/types/admin";

const NO_ANSWER = "The website did not answer. Check your internet connection and look whether the change was saved.";

/**
 * Runs a Server Action that changes something. "busy" stays true until the new data is on the screen,
 * not only until the answer arrives. Otherwise a quick click could still use the old data.
 * What "then" changes on the screen appears together with the new data.
 */
export function useChange() {
  const [busy, startTransition] = useTransition();

  const change = (work: () => Promise<ActionResult>, then: (result: ActionResult) => void) =>
    new Promise<ActionResult>((resolve) => {
      startTransition(async () => {
        // A lost connection becomes a normal message.
        const result = await work().catch((): ActionResult => ({ ok: false, message: NO_ANSWER }));
        startTransition(() => then(result));
        resolve(result);
      });
    });

  return [busy, change] as const;
}
