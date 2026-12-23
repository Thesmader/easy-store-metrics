# Easy Store Metrics

The goal: merchants ask questions about their store in plain English and get the metrics back as visuals.

So far the repo has the metric functions and a dashboard over a sample order history. The plain-English questions are not built yet.

## Run it

Needs Node 22 or later.

```bash
npm install
npm test
npm run dev
```

Then open http://localhost:3000.

## Dashboard

The dashboard opens on this month. Pick last week, this month or your own dates, and every number on the page follows. The dates are in the URL (`/?start=2025-10-20&end=2025-10-26`), so a view can be shared as a link.

## Metrics

Each function in `src/lib/metrics.ts` takes a start and an end date as `YYYY-MM-DD`. Both days are included. The functions read a file from disk, so call them from server code.

| Function | Returns |
| --- | --- |
| `getSales(start, end)` | Order totals placed in the range, refunds dated in the range, and the difference |
| `getTopProducts(start, end)` | The five products with the highest revenue, after discounts and before refunds |
| `getReturnedUnits(start, end)` | Units per product with a return date in the range, whenever they were ordered |
| `getRepeatCustomerRate(start, end)` | The share of customers ordering in the range who had ordered before |

```ts
import { lastWeek, TODAY } from "@/lib/dates";
import { getSales } from "@/lib/metrics";

const { start, end } = lastWeek(TODAY);
getSales(start, end);
// { orderTotal: 543.5, refunds: 792.15, netSales: -248.65 }
```

## Things to know

- Today is fixed at 2025-10-27, the latest order date in the sample file. `lastWeek(TODAY)` is 20–26 Oct 2025 and `thisMonth(TODAY)` is 1–27 Oct 2025, labelled as in progress.
- Refunds count on the day of the return, so net sales can be negative when a period refunds more than it sells.
- Repeat customers come from the file's `is_repeat_customer` column. Some of them have earlier orders that are not in the file, so counting orders in the file alone would miss them.
- Orders count towards sales on their order date, including those not fulfilled yet.
- The file does not name a currency, so amounts are plain numbers.
