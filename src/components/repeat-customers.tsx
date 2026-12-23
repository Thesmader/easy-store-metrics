import { formatPercent } from "@/lib/format";
import type { RepeatCustomerRate } from "@/lib/metrics";

export function RepeatCustomers({
  repeatCustomers,
  totalCustomers,
  rate,
}: RepeatCustomerRate) {
  return (
    <section>
      <h2 className="text-xl font-semibold">Repeat customers</h2>
      <p className="mt-1 text-muted">
        Customers in these dates who had ordered before
      </p>
      {rate === null ? (
        <p className="mt-6">No customers ordered in these dates.</p>
      ) : (
        <>
          <div className="mt-6 flex items-baseline justify-between gap-4">
            <span className="text-4xl font-semibold tracking-tight">
              {formatPercent(rate)}
            </span>
            <span>
              {repeatCustomers} of {totalCustomers} customers
            </span>
          </div>
          <div aria-hidden className="mt-3 h-3 rounded bg-orders/20">
            <div
              className="h-full rounded bg-orders"
              style={{ width: `${rate * 100}%` }}
            />
          </div>
        </>
      )}
    </section>
  );
}
