import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import type { IsoDate } from "./dates";

export type LineItem = {
  orderDate: IsoDate;
  customerId: string;
  isRepeatCustomer: boolean;
  productId: string;
  productTitle: string;
  quantity: number;
  lineTotalCents: number;
  returned: { date: IsoDate; refundCents: number } | null;
};

type CsvRow = Record<
  | "order_date"
  | "customer_id"
  | "is_repeat_customer"
  | "product_id"
  | "product_title"
  | "quantity"
  | "line_total"
  | "returned"
  | "return_date"
  | "refund_amount",
  string
>;

function parseCents(amount: string): number {
  if (!/^\d+\.\d{2}$/.test(amount)) {
    throw new Error(`Expected an amount like 28.00, got "${amount}"`);
  }
  return Math.round(Number(amount) * 100);
}

function parseLineItem(row: CsvRow): LineItem {
  return {
    orderDate: row.order_date,
    customerId: row.customer_id,
    isRepeatCustomer: row.is_repeat_customer === "true",
    productId: row.product_id,
    productTitle: row.product_title,
    quantity: Number(row.quantity),
    lineTotalCents: parseCents(row.line_total),
    returned:
      row.returned === "true"
        ? {
            date: row.return_date,
            refundCents: parseCents(row.refund_amount),
          }
        : null,
  };
}

const csv = readFileSync(
  path.join(process.cwd(), "data", "store_order_history.csv"),
  "utf8",
);

export const lineItems: LineItem[] = parse<CsvRow>(csv, { columns: true }).map(
  parseLineItem,
);
