/**
 * The time zone of the VIRELTO office. The live server uses another clock, so dates in the admin
 * are always shown, filtered and counted in this one. Change it here if the office is somewhere else.
 */
export const OFFICE_TIME_ZONE = "Asia/Karachi";

/** The day in the office, as "2026-12-31". */
export const officeDay = (date: Date) => date.toLocaleDateString("en-CA", { timeZone: OFFICE_TIME_ZONE });

/** "31 Dec 2026, 14:05" */
export const officeDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: OFFICE_TIME_ZONE,
  });
