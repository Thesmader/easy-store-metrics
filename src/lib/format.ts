import type { DateRange } from "./dates";

const MINUS_SIGN = "−";

const amount = new Intl.NumberFormat("en", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "negative",
});

const percent = new Intl.NumberFormat("en", { style: "percent" });

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatAmount(value: number): string {
  return amount.format(value).replace("-", MINUS_SIGN);
}

export function formatPercent(value: number): string {
  return percent.format(value);
}

export function formatDateRange({ start, end }: DateRange): string {
  return day.formatRange(new Date(start), new Date(end));
}
