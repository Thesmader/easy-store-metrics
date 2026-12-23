import { Suspense } from "react";
import { NetSales } from "@/components/net-sales";
import { ProductBars } from "@/components/product-bars";
import { RangePicker } from "@/components/range-picker";
import { RepeatCustomers } from "@/components/repeat-customers";
import { dateRangeFromParams } from "@/lib/date-range-params";
import { TODAY, type DateRange } from "@/lib/dates";
import { formatAmount, formatDateRange } from "@/lib/format";
import {
  getRepeatCustomerRate,
  getReturnedUnits,
  getSales,
  getTopProducts,
} from "@/lib/metrics";

const CONTAINER = "mx-auto max-w-6xl px-5 sm:px-8";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      <header
        className={`${CONTAINER} flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-6`}
      >
        <h1 className="text-lg font-semibold">Easy Store Metrics</h1>
        <p className="text-muted">
          Sample data up to {formatDateRange({ start: TODAY, end: TODAY })}
        </p>
      </header>
      <main>
        <Suspense
          fallback={<p className={`${CONTAINER} min-h-screen`}>Loading metrics…</p>}
        >
          <Dashboard searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function Dashboard({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const range = dateRangeFromParams(await searchParams);
  return (
    <>
      <div className={`${CONTAINER} pb-6`}>
        <RangePicker range={range} />
      </div>
      {range === null ? (
        <p role="alert" className={`${CONTAINER} py-10 text-lg`}>
          Those dates don’t make a range. Pick a start date on or before the end
          date.
        </p>
      ) : (
        <Metrics range={range} />
      )}
    </>
  );
}

function Metrics({ range }: { range: DateRange }) {
  const { start, end } = range;
  return (
    <>
      <div className="bg-band">
        <div className={`${CONTAINER} py-10 sm:py-14`}>
          <NetSales sales={getSales(start, end)} range={range} />
        </div>
      </div>
      <div
        className={`${CONTAINER} grid gap-x-16 gap-y-12 py-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <ProductBars
          title="Top products"
          note="By revenue, after discounts and before refunds"
          emptyMessage="No orders in these dates."
          color="bg-orders"
          bars={getTopProducts(start, end).map(({ revenue, ...product }) => ({
            ...product,
            value: revenue,
            valueLabel: formatAmount(revenue),
          }))}
        />
        <div className="space-y-12">
          <ProductBars
            title="Returned units"
            note="Returned in these dates, whenever they were ordered"
            emptyMessage="No returns in these dates."
            color="bg-refunds"
            bars={getReturnedUnits(start, end).map(({ units, ...product }) => ({
              ...product,
              value: units,
              valueLabel: String(units),
            }))}
          />
          <RepeatCustomers {...getRepeatCustomerRate(start, end)} />
        </div>
      </div>
    </>
  );
}
