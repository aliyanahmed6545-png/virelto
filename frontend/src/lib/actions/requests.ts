"use server";

import { refresh } from "next/cache";
import { AdminProblem } from "@backend/admin-problem";
import { changeRequest, deleteRequest } from "@backend/admin-requests";
import { attemptChange, WRONG_DATA } from "@/lib/admin/attempt-change";
import { idSchema } from "@/lib/validation/catalog";
import { requestChangeSchema, requestKindSchema } from "@/lib/validation/request-filter";
import type { RequestChange, RequestKind } from "@/types/admin";

function target(kind: unknown, id: unknown): [RequestKind, string] {
  const checkedKind = requestKindSchema.safeParse(kind);
  const checkedId = idSchema.safeParse(id);
  if (!checkedKind.success || !checkedId.success) throw new AdminProblem(WRONG_DATA);
  return [checkedKind.data, checkedId.data];
}

/** Changes the status, the private notes or the archive mark. */
export async function changeRequestAction(kind: RequestKind, id: string, change: RequestChange) {
  return attemptChange(async (admin) => {
    const checked = requestChangeSchema.safeParse(change);
    if (!checked.success) throw new AdminProblem(checked.error.issues[0].path[0] === "notes" ? checked.error.issues[0].message : WRONG_DATA);
    await changeRequest(...target(kind, id), checked.data, admin);
    refresh();
  });
}

/** The page of the request does not exist after this, so the screen goes back to the list by itself. */
export async function deleteRequestAction(kind: RequestKind, id: string) {
  return attemptChange((admin) => deleteRequest(...target(kind, id), admin));
}
