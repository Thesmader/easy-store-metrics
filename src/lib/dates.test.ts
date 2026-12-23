import { expect, test } from "vitest";
import { lastWeek, thisMonth, TODAY, within } from "./dates";

test("last week is the full Monday to Sunday week before today's week", () => {
  const weekOf20Oct = {
    start: "2025-10-20",
    end: "2025-10-26",
    label: "Last week",
  };
  expect(lastWeek(TODAY)).toEqual(weekOf20Oct);
  expect(lastWeek("2025-11-02")).toEqual(weekOf20Oct);
});

test("this month runs from the 1st to today and is labelled in progress", () => {
  expect(thisMonth(TODAY)).toEqual({
    start: "2025-10-01",
    end: "2025-10-27",
    label: "This month (in progress)",
  });
});

test("this month drops the in progress label on the month's last day", () => {
  expect(thisMonth("2025-10-31").label).toBe("This month");
});

test("a range includes its start and end dates", () => {
  const inRange = within("2025-10-20", "2025-10-26");
  expect(
    ["2025-10-19", "2025-10-20", "2025-10-26", "2025-10-27"].map(inRange),
  ).toEqual([false, true, true, false]);
});

test("a reversed or malformed range is rejected", () => {
  expect(() => within("2025-10-26", "2025-10-20")).toThrow(RangeError);
  expect(() => within("2025-02-30", "2025-03-01")).toThrow(RangeError);
  expect(() => within("last week", "2025-10-26")).toThrow(RangeError);
});
