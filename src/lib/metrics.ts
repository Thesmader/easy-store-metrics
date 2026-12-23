import { within, type IsoDate } from "./dates";
import { lineItems, type LineItem } from "./orders";

export type Sales = { orderTotal: number; refunds: number; netSales: number };
export type ProductRevenue = {
  productId: string;
  productTitle: string;
  revenue: number;
};
export type ProductReturns = {
  productId: string;
  productTitle: string;
  units: number;
};
export type RepeatCustomerRate = {
  repeatCustomers: number;
  totalCustomers: number;
  /** From 0 to 1, or null when nobody ordered in the range. */
  rate: number | null;
};

const TOP_PRODUCTS_LIMIT = 5;

function orderedWithin(start: IsoDate, end: IsoDate): LineItem[] {
  const inRange = within(start, end);
  return lineItems.filter((item) => inRange(item.orderDate));
}

function returnedWithin(start: IsoDate, end: IsoDate): LineItem[] {
  const inRange = within(start, end);
  return lineItems.filter(
    (item) => item.returned !== null && inRange(item.returned.date),
  );
}

function sum(items: LineItem[], valueOf: (item: LineItem) => number): number {
  return items.reduce((total, item) => total + valueOf(item), 0);
}

function totalByProduct(
  items: LineItem[],
  valueOf: (item: LineItem) => number,
) {
  return [...Map.groupBy(items, (item) => item.productId)]
    .map(([productId, productItems]) => ({
      productId,
      productTitle: productItems[0].productTitle,
      total: sum(productItems, valueOf),
    }))
    .sort((a, b) => b.total - a.total);
}

/** Totals of orders placed in the range, minus refunds for returns dated in the range. */
export function getSales(start: IsoDate, end: IsoDate): Sales {
  const orderCents = sum(
    orderedWithin(start, end),
    (item) => item.lineTotalCents,
  );
  const refundCents = sum(
    returnedWithin(start, end),
    (item) => item.returned?.refundCents ?? 0,
  );
  return {
    orderTotal: orderCents / 100,
    refunds: refundCents / 100,
    netSales: (orderCents - refundCents) / 100,
  };
}

/** The five products with the highest revenue after discounts and before refunds. */
export function getTopProducts(
  start: IsoDate,
  end: IsoDate,
): ProductRevenue[] {
  return totalByProduct(
    orderedWithin(start, end),
    (item) => item.lineTotalCents,
  )
    .slice(0, TOP_PRODUCTS_LIMIT)
    .map(({ total, ...product }) => ({ ...product, revenue: total / 100 }));
}

/** Units returned in the range per product, whenever they were ordered. */
export function getReturnedUnits(
  start: IsoDate,
  end: IsoDate,
): ProductReturns[] {
  return totalByProduct(
    returnedWithin(start, end),
    (item) => item.quantity,
  ).map(({ total, ...product }) => ({ ...product, units: total }));
}

/** The share of customers ordering in the range who had already ordered before. */
export function getRepeatCustomerRate(
  start: IsoDate,
  end: IsoDate,
): RepeatCustomerRate {
  const items = orderedWithin(start, end);
  const totalCustomers = new Set(items.map((item) => item.customerId)).size;
  const repeatCustomers = new Set(
    items.filter((item) => item.isRepeatCustomer).map((item) => item.customerId),
  ).size;
  return {
    repeatCustomers,
    totalCustomers,
    rate: totalCustomers === 0 ? null : repeatCustomers / totalCustomers,
  };
}
