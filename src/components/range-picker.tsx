import Form from "next/form";
import Link from "next/link";
import { lastWeek, thisMonth, TODAY, type DateRange } from "@/lib/dates";

const PRESETS = [lastWeek(TODAY), thisMonth(TODAY)];

export function RangePicker({ range }: { range: DateRange | null }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <nav aria-label="Date range" className="flex gap-6">
        {PRESETS.map(({ start, end, label }) => (
          <Link
            key={label}
            href={{ pathname: "/", query: { start, end } }}
            aria-current={
              range?.start === start && range.end === end ? "page" : undefined
            }
            className="border-b-2 border-transparent py-1.5 text-muted hover:text-ink aria-[current=page]:border-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>
      <Form
        key={`${range?.start} ${range?.end}`}
        action="/"
        className="flex flex-wrap items-center gap-2"
      >
        <DateField label="From" name="start" value={range?.start} />
        <DateField label="to" name="end" value={range?.end} />
        <button className="cursor-pointer rounded bg-ink px-3 py-1.5 font-medium text-page">
          Show
        </button>
      </Form>
    </div>
  );
}

function DateField({
  label,
  name,
  value,
}: {
  label: string;
  name: string;
  value: string | undefined;
}) {
  return (
    <label className="flex items-center gap-2 text-muted">
      {label}
      <input
        type="date"
        name={name}
        defaultValue={value}
        max={TODAY}
        required
        className="rounded border border-rule bg-page px-2 py-1 text-ink"
      />
    </label>
  );
}
