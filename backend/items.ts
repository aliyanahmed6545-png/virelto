import mongoose, { type ClientSession, type Model } from "@/lib/mongoose";
import { AdminProblem } from "./admin-problem";
import type { Publishable } from "./models/shared";

// Small helpers for every list the admin can add to, put in order and delete from.

export const inOrder = { order: 1, name: 1 } as const;

export const gone = () => new AdminProblem("This item is no longer in the database. Reload the page.");

/** True when MongoDB refused a value that must be different for every item. */
export const isDouble = (error: unknown) => error instanceof Error && "code" in error && error.code === 11000;

/** Writes the order numbers 1, 2, 3 and so on, but only where they changed. */
export async function setOrder(model: Model<Publishable>, session: ClientSession, arrange: (ids: string[]) => string[]) {
  const items = await model.find().sort(inOrder).select("order").session(session).lean();
  const now = new Map(items.map((item) => [String(item._id), item.order]));
  const writes = arrange([...now.keys()]).flatMap((id, i) =>
    now.get(id) === i + 1
      ? []
      : { updateOne: { filter: { _id: new mongoose.Types.ObjectId(id) }, update: { $set: { order: i + 1 } }, timestamps: false } },
  );
  if (writes.length) await model.bulkWrite(writes, { session });
}

/** Puts an item at a place, where 1 is first. Without a place it comes last. */
export const placeItem = (model: Model<Publishable>, session: ClientSession, id: string, place?: number) =>
  setOrder(model, session, (ids) => {
    const rest = ids.filter((other) => other !== id);
    rest.splice(place === undefined ? rest.length : place - 1, 0, id);
    return rest;
  });

/** Moves an item one place up (-1) or down (1). */
export const stepItem = (model: Model<Publishable>, session: ClientSession, id: string, step: -1 | 1) =>
  setOrder(model, session, (ids) => {
    const from = ids.indexOf(id);
    if (from < 0) throw gone();
    const to = from + step;
    if (to < 0 || to >= ids.length) return ids;
    const next = [...ids];
    [next[from], next[to]] = [next[to], next[from]];
    return next;
  });
