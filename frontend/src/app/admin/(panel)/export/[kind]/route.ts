import { exportRequests } from "@backend/admin-requests";
import { getAdmin } from "@/lib/auth/session";
import { toCsv } from "@/lib/csv";
import { officeDateTime, officeDay } from "@/lib/office-time";
import { requestFilterSchema, requestKindSchema } from "@/lib/validation/request-filter";
import { REQUEST_NAMES } from "@/types/admin";

const HEADERS = [
  "Date", "Status", "Name", "Email", "Phone", "Company", "Country", "About", "Best time", "Message", "Sent from", "Page", "Private notes",
];

/** Downloads the list as a CSV file, with the same filter as the screen. Only for a logged-in admin. */
export async function GET(request: Request, { params }: RouteContext<"/admin/export/[kind]">) {
  const plain = (text: string, status: number) => new Response(text, { status, headers: { "Cache-Control": "no-store" } });
  try {
    const admin = await getAdmin();
    if (!admin) return plain("Please log in first.", 401);
    const kind = requestKindSchema.safeParse((await params).kind);
    if (!kind.success) return plain("Not found.", 404);

    const filter = requestFilterSchema.parse(Object.fromEntries(new URL(request.url).searchParams));
    const items = await exportRequests(kind.data, filter, admin.name || "Admin");
    const rows = items.map((item) => [
      officeDateTime(item.date), item.status, item.name, item.email, item.phone, item.company, item.country,
      item.topic, item.time, item.message, item.source, item.page, item.notes,
    ]);
    return new Response(toCsv([HEADERS, ...rows]), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="virelto-${REQUEST_NAMES[kind.data].path}-${officeDay(new Date())}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("The export was not made:", error instanceof Error ? error.name : "unknown error");
    return plain("The file could not be made. Please try again in a moment.", 503);
  }
}
