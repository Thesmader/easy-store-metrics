import { isDateRange, thisMonth, TODAY, type DateRange } from "./dates";

type SearchParams = Record<string, string | string[] | undefined>;

/** Reads the range from the URL: this month when none is given, null when it is not a valid range. */
export function dateRangeFromParams({
  start,
  end,
}: SearchParams): DateRange | null {
  if (start === undefined && end === undefined) return thisMonth(TODAY);
  if (typeof start !== "string" || typeof end !== "string") return null;
  return isDateRange(start, end) ? { start, end } : null;
}
