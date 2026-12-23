/** A calendar date written as YYYY-MM-DD. */
export type IsoDate = string;

export type DateRange = { start: IsoDate; end: IsoDate };

export type Period = DateRange & { label: string };

/** The latest order date in data/store_order_history.csv. */
export const TODAY: IsoDate = "2025-10-27";

function toUtcDate(date: IsoDate): Date {
  return new Date(`${date}T00:00:00Z`);
}

function isIsoDate(value: string): boolean {
  const parsed = toUtcDate(value);
  return !Number.isNaN(parsed.getTime()) && toIsoDate(parsed) === value;
}

function toIsoDate(date: Date): IsoDate {
  return date.toISOString().slice(0, 10);
}

function addDays(date: IsoDate, days: number): IsoDate {
  const shifted = toUtcDate(date);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return toIsoDate(shifted);
}

/** True when both are real YYYY-MM-DD dates and start is not after end. */
export function isDateRange(start: string, end: string): boolean {
  return isIsoDate(start) && isIsoDate(end) && start <= end;
}

/** Builds a check for dates from start to end, both days included. */
export function within(
  start: IsoDate,
  end: IsoDate,
): (date: IsoDate) => boolean {
  if (!isDateRange(start, end)) {
    throw new RangeError(
      `Expected YYYY-MM-DD dates with start not after end, got "${start}" and "${end}"`,
    );
  }
  return (date) => date >= start && date <= end;
}

/** The full Monday to Sunday week before the week containing today. */
export function lastWeek(today: IsoDate): Period {
  const daysSinceMonday = (toUtcDate(today).getUTCDay() + 6) % 7;
  const thisMonday = addDays(today, -daysSinceMonday);
  return {
    start: addDays(thisMonday, -7),
    end: addDays(thisMonday, -1),
    label: "Last week",
  };
}

/** The 1st of the month to today, labelled "in progress" until the month's last day. */
export function thisMonth(today: IsoDate): Period {
  const start = `${today.slice(0, 7)}-01`;
  const isLastDay = addDays(today, 1).slice(0, 7) !== today.slice(0, 7);
  return {
    start,
    end: today,
    label: isLastDay ? "This month" : "This month (in progress)",
  };
}
