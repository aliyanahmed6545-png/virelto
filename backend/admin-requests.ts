import mongoose, { type Model } from "@/lib/mongoose";
import { OFFICE_TIME_ZONE } from "@/lib/office-time";
import type { RequestFilter } from "@/lib/validation/request-filter";
import { REQUEST_NAMES, type ActivityLine, type AdminRequest, type RequestChange, type RequestKind } from "@/types/admin";
import { AdminProblem } from "./admin-problem";
import { connectToDatabase } from "./connect";
import { Activity, DemoRequest, Inquiry } from "./models";
import type { RequestAdminFields } from "./models/shared";
import { together } from "./transaction";

// What the admin can do with inquiries and demo requests. The callers check the login first.

export const PAGE_SIZE = 10;

/** A saved request of either kind. The fields that only one kind has are optional. */
interface StoredRequest extends RequestAdminFields {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  page: string;
  createdAt: Date;
  subject?: string;
  source?: "website" | "chatbot";
  interest?: string;
  country?: string;
  time?: string;
}

const models = { inquiry: Inquiry, demo: DemoRequest } as unknown as Record<RequestKind, Model<StoredRequest>>;

const newestFirst = { createdAt: -1, _id: -1 } as const;
const gone = () => new AdminProblem("This request is no longer in the database. Go back to the list.");
const officeDay = { $dateToString: { date: "$createdAt", format: "%Y-%m-%d", timezone: OFFICE_TIME_ZONE } };

function toAdminRequest(kind: RequestKind, item: StoredRequest & { _id: unknown }): AdminRequest {
  const inquirySource = item.source === "chatbot" ? "Chatbot" : "Contact form";
  return {
    id: String(item._id),
    kind,
    name: item.name,
    email: item.email ?? "",
    phone: item.phone ?? "",
    company: item.company ?? "",
    topic: (kind === "demo" ? item.interest : item.subject) ?? "",
    country: item.country ?? "",
    time: item.time ?? "",
    message: item.message ?? "",
    source: kind === "demo" ? "Demo form" : inquirySource,
    page: item.page ?? "",
    date: item.createdAt.toISOString(),
    status: item.status,
    archived: item.archived ?? false,
    notes: item.notes ?? "",
  };
}

function toQuery({ q, status, from, to, show }: RequestFilter) {
  // The words are searched as plain text, so signs such as * and ( have no special meaning.
  const words = q && { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const days = [...(from ? [{ $gte: [officeDay, from] }] : []), ...(to ? [{ $lte: [officeDay, to] }] : [])];
  return {
    archived: show === "archived" ? true : { $ne: true },
    ...(status && { status }),
    ...(days.length && { $expr: { $and: days } }),
    ...(words && { $or: ["name", "email", "phone", "company", "subject", "interest", "message"].map((field) => ({ [field]: words })) }),
  };
}

export async function listRequests(kind: RequestKind, filter: RequestFilter) {
  await connectToDatabase();
  const query = toQuery(filter);
  const total = await models[kind].countDocuments(query);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(filter.page, pages);
  const items = await models[kind].find(query).sort(newestFirst).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean();
  return { items: items.map((item) => toAdminRequest(kind, item)), total, page, pages };
}

/** Every request that matches the filter, for the CSV file. It writes down who made the file. */
export async function exportRequests(kind: RequestKind, filter: RequestFilter, by: string) {
  await connectToDatabase();
  const items = await models[kind].find(toQuery(filter)).sort(newestFirst).lean();
  const { one, many } = REQUEST_NAMES[kind];
  await Activity.create({ kind, by, what: `Exported ${items.length} ${items.length === 1 ? one : many} to a CSV file` });
  return items.map((item) => toAdminRequest(kind, item));
}

async function readActivity(filter: { request?: string }, limit: number): Promise<ActivityLine[]> {
  const lines = await Activity.find(filter).sort({ at: -1, _id: -1 }).limit(limit).lean();
  return lines.map(({ _id, by, what, at }) => ({ id: String(_id), by, what, at: at.toISOString() }));
}

export async function readRequest(kind: RequestKind, id: string) {
  await connectToDatabase();
  const [item, activity] = await Promise.all([models[kind].findById(id).lean(), readActivity({ request: id }, 100)]);
  return item && { request: toAdminRequest(kind, item), activity };
}

/** Saves a new status, the notes or the archive mark, together with a line about who did it. */
export async function changeRequest(kind: RequestKind, id: string, change: RequestChange, by: string) {
  await together(async (session) => {
    const item = await models[kind].findById(id).session(session);
    if (!item) throw gone();
    const done: string[] = [];
    if (change.status && change.status !== item.status) done.push(`Status changed from ${item.status} to ${change.status}`);
    if (change.notes !== undefined && change.notes !== (item.notes ?? "")) done.push(change.notes ? "Private notes changed" : "Private notes removed");
    if (change.archived !== undefined && change.archived !== (item.archived ?? false)) done.push(change.archived ? "Moved to the archive" : "Taken out of the archive");
    if (!done.length) return;

    item.set(change);
    await item.save({ session });
    await Activity.create(done.map((what) => ({ kind, request: item._id, by, what })), { session, ordered: true });
  });
}

/** Deletes the request for good. Only a line without the visitor's details stays. */
export async function deleteRequest(kind: RequestKind, id: string, by: string) {
  await together(async (session) => {
    const item = await models[kind].findByIdAndDelete(id, { session });
    if (!item) throw gone();
    const day = item.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: OFFICE_TIME_ZONE });
    await Activity.create([{ kind, request: new mongoose.Types.ObjectId(id), by, what: `Deleted ${REQUEST_NAMES[kind].a} of ${day}` }], { session });
  });
}

/** The numbers for the dashboard. The count of each day includes archived requests, the other numbers do not. */
export async function readOverview(firstDay: string) {
  await connectToDatabase();
  const active = { archived: { $ne: true } };
  const read = async (kind: RequestKind) => {
    const [total, waiting, newest, days] = await Promise.all([
      models[kind].countDocuments(active),
      models[kind].countDocuments({ ...active, status: "New" }),
      models[kind].find(active).sort(newestFirst).limit(5).lean(),
      models[kind].aggregate<{ _id: string; count: number }>([
        { $match: { $expr: { $gte: [officeDay, firstDay] } } },
        { $group: { _id: officeDay, count: { $sum: 1 } } },
      ]),
    ]);
    return { total, waiting, newest: newest.map((item) => toAdminRequest(kind, item)), days };
  };
  const [inquiry, demo, activity] = await Promise.all([read("inquiry"), read("demo"), readActivity({}, 5)]);
  return { inquiry, demo, activity };
}
