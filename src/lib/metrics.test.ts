import { describe, expect, test } from "vitest";
import {
  getRepeatCustomerRate,
  getReturnedUnits,
  getSales,
  getTopProducts,
} from "./metrics";

const LAST_WEEK = ["2025-10-20", "2025-10-26"] as const;
const THIS_MONTH = ["2025-10-01", "2025-10-27"] as const;
const JULY = ["2025-07-01", "2025-07-31"] as const;
const BEFORE_FIRST_ORDER = ["2025-01-01", "2025-01-31"] as const;

describe("getSales", () => {
  test("subtracts refunds dated in the range from orders placed in it", () => {
    expect(getSales(...THIS_MONTH)).toEqual({
      orderTotal: 2261.25,
      refunds: 994.94,
      netSales: 1266.31,
    });
  });

  test("goes negative when refunds exceed orders", () => {
    expect(getSales(...LAST_WEEK)).toEqual({
      orderTotal: 543.5,
      refunds: 792.15,
      netSales: -248.65,
    });
  });
});

describe("getTopProducts", () => {
  test("ranks by revenue and stops at five", () => {
    expect(
      getTopProducts(...THIS_MONTH).map((p) => [p.productTitle, p.revenue]),
    ).toEqual([
      ["Alpine Down Parka", 854.1],
      ["Northridge Insulated Jacket", 453.15],
      ["Selvedge Slim Jeans", 212.4],
      ["Cable Knit Cardigan", 186.2],
      ["Merino Crew Sweater", 176],
    ]);
  });
});

describe("getReturnedUnits", () => {
  test("groups units by product", () => {
    expect(
      getReturnedUnits(...LAST_WEEK).map((p) => [p.productTitle, p.units]),
    ).toEqual([
      ["Alpine Down Parka", 3],
      ["Northridge Insulated Jacket", 1],
    ]);
  });

  test("counts a return in the range for an order placed before it", () => {
    expect(getReturnedUnits(...JULY)).toEqual([
      { productId: "P-1003", productTitle: "Harbor Rain Shell", units: 1 },
    ]);
  });
});

describe("getRepeatCustomerRate", () => {
  test("counts customers whose earlier orders fall outside the range", () => {
    expect(getRepeatCustomerRate(...LAST_WEEK)).toEqual({
      repeatCustomers: 2,
      totalCustomers: 4,
      rate: 0.5,
    });
  });

  test("counts each customer once", () => {
    expect(getRepeatCustomerRate(...THIS_MONTH)).toEqual({
      repeatCustomers: 4,
      totalCustomers: 12,
      rate: 4 / 12,
    });
  });

  test("has no rate when nobody ordered", () => {
    expect(getRepeatCustomerRate(...BEFORE_FIRST_ORDER).rate).toBeNull();
  });
});
