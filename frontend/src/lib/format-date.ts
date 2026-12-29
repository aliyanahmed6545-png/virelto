/** "2026-12-24" becomes "24 Dec", or "24 December 2026" when long. */
export function formatDate(date: string, long = false): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: long ? "long" : "short",
    year: long ? "numeric" : undefined,
    timeZone: "UTC",
  });
}
