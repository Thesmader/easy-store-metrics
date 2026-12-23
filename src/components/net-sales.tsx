import type { DateRange } from "@/lib/dates";
import { formatAmount, formatDateRange } from "@/lib/format";
import type { Sales } from "@/lib/metrics";

export function NetSales({ sales, range }: { sales: Sales; range: DateRange }) {
  const { orderTotal, refunds, netSales } = sales;
  const lowest = Math.min(0, netSales);
  const span = orderTotal - lowest || 1;
  const position = (value: number) => ((value - lowest) / span) * 100;

  const steps = [
    { name: "Orders", amount: orderTotal, from: 0, color: "bg-orders" },
    { name: "Refunds", amount: -refunds, from: orderTotal, color: "bg-refunds" },
    { name: "Net sales", amount: netSales, from: 0, color: "bg-ink" },
  ];

  return (
    <section
      aria-labelledby="net-sales"
      className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2 id="net-sales" className="text-lg">
          Net sales, {formatDateRange(range)}
        </h2>
        <p className="mt-1 text-6xl font-semibold tracking-tight sm:text-7xl">
          {formatAmount(netSales)}
        </p>
        <p className="mt-4 max-w-[44ch] text-muted">
          {netSales < 0 && "Refunds were higher than orders. "}
          Refunds count on the day of the return, so they can be for orders
          placed before these dates.
        </p>
      </div>
      <ul>
        {steps.map(({ name, amount, from, color }) => (
          <li
            key={name}
            className="grid grid-cols-2 items-center sm:grid-cols-[5.5rem_1fr_6rem]"
          >
            <span>{name}</span>
            <span className="text-right font-semibold tabular-nums sm:order-last">
              {formatAmount(amount)}
            </span>
            <div
              aria-hidden
              className="relative col-span-2 h-12 sm:col-span-1 sm:h-14"
            >
              <div
                className="absolute inset-y-0 w-px bg-muted"
                style={{ left: `${position(0)}%` }}
              />
              <div
                className={`absolute inset-y-0 my-auto h-6 ${color} ${amount < 0 ? "rounded-l" : "rounded-r"}`}
                style={{
                  left: `${position(Math.min(from, from + amount))}%`,
                  width: `${(Math.abs(amount) / span) * 100}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
