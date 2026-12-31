import type { Model } from "@/lib/mongoose";
import type { ContentSection } from "@/types/admin";
import { AdminProblem } from "./admin-problem";
import { connectToDatabase } from "./connect";
import { gone, inOrder, isDouble, placeItem, setOrder, stepItem } from "./items";
import { Blog, Integration, TeamMember, Testimonial } from "./models";
import type { Publishable } from "./models/shared";
import { together } from "./transaction";

// Everything the admin can do with integrations, articles, testimonials and team members.
// The Server Actions check the login and the data before they call these functions.

/** The fields of one item. The models know which ones belong to which kind, and leave out the rest. */
export type ContentFields = Record<string, unknown>;

const models = {
  integrations: Integration, blog: Blog, testimonials: Testimonial, team: TeamMember,
} as unknown as Record<ContentSection, Model<Publishable>>;

/** Articles are sorted by date. The other lists have an order that the admin chooses. */
const hasOrder = (section: ContentSection) => section !== "blog";

/** All items of one kind, drafts too, in the order of the website. */
export async function readContent(section: ContentSection): Promise<(ContentFields & { _id: string })[]> {
  await connectToDatabase();
  const items = await models[section].find().sort(hasOrder(section) ? inOrder : { date: -1, title: 1 }).lean();
  return JSON.parse(JSON.stringify(items));
}

/** Adds an item (id is null) or changes one. Without a place, a new item comes last. */
export async function saveContent(section: ContentSection, id: string | null, fields: ContentFields, place?: number) {
  const model = models[section];
  try {
    await together(async (session) => {
      const item = id ? await model.findById(id).session(session) : new model({ order: 0 });
      if (!item) throw gone();
      item.set(fields);
      // An integration has no page of its own, so nobody has to choose a slug for it.
      if (section === "integrations" && !id) item.set("slug", String(item._id));
      await item.save({ session });
      if (hasOrder(section) && (place !== undefined || !id)) await placeItem(model, session, String(item._id), place);
    });
  } catch (error) {
    if (isDouble(error)) throw new AdminProblem("Another article already uses this slug. Choose another one.", "slug");
    throw error;
  }
}

export async function deleteContent(section: ContentSection, id: string) {
  await together(async (session) => {
    if (!(await models[section].findByIdAndDelete(id, { session }))) throw gone();
    if (hasOrder(section)) await setOrder(models[section], session, (ids) => ids);
  });
}

export async function setContentStatus(section: ContentSection, id: string, status: Publishable["status"]) {
  await connectToDatabase();
  const { matchedCount } = await models[section].updateOne({ _id: id }, { $set: { status } }, { runValidators: true });
  if (!matchedCount) throw gone();
}

/** Moves an item one place up (-1) or down (1). */
export async function moveContent(section: ContentSection, id: string, step: -1 | 1) {
  await together((session) => stepItem(models[section], session, id, step));
}
