/** A calendar date written as YYYY-MM-DD. */
export type IsoDate = string;

export type Period = { start: IsoDate; end: IsoDate; label: string };

/** The latest order date in data/store_order_history.csv. */
export const TODAY: IsoDate = "2025-10-27";

function toUtcDate(date: IsoDate): Date {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || toIsoDate(parsed) !== date) {
    throw new RangeError(`Expected a YYYY-MM-DD date, got "${date}"`);
  }
  return parsed;
}

function toIsoDate(date: Date): IsoDate {
  return date.toISOString().slice(0, 10);
}

function addDays(date: IsoDate, days: number): IsoDate {
  const shifted = toUtcDate(date);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return toIsoDate(shifted);
}

/** Builds a check for dates from start to end, both days included. */
export function within(
  start: IsoDate,
  end: IsoDate,
): (date: IsoDate) => boolean {
  if (toUtcDate(start) > toUtcDate(end)) {
    throw new RangeError(`Start date ${start} is after end date ${end}`);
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
