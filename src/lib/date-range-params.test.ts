import { expect, test } from "vitest";
import { dateRangeFromParams } from "./date-range-params";

test("shows this month when the URL has no range", () => {
  expect(dateRangeFromParams({})).toMatchObject({
    start: "2025-10-01",
    end: "2025-10-27",
  });
});

test("uses the range in the URL", () => {
  const range = { start: "2025-07-01", end: "2025-07-31" };
  expect(dateRangeFromParams(range)).toEqual(range);
});

test.each([
  { start: "2025-10-26", end: "2025-10-20" },
  { start: "2025-02-30", end: "2025-03-01" },
  { start: "2025-10-20" },
  { start: ["2025-10-20", "2025-10-21"], end: "2025-10-26" },
])("rejects %j", (params) => {
  expect(dateRangeFromParams(params)).toBeNull();
});
